/**
 * The two programs of ours inside a box (box.ts), in Python: it is in the image already, starts in a tenth of Node's
 * time under gVisor and holds a tenth of its memory. Both are sent as text on the command line, which a learner's program
 * can read in /proc: there is nothing in them, or in what they are given, that says what a check expects.
 */

/**
 * The first process of the namespaces, root in there and nowhere else: it brings the loopback up, starts the caller, and
 * starts and stops the learner's program when the judge says so. Orders come on fd 0 and news goes out on fd 1, a line
 * of JSON each. fd 3 is the program's output and 6 its errors; 4 and 5 are the caller's. The program is given those two and nothing else.
 */
export const SUPERVISOR = String.raw`
import fcntl, json, os, signal, socket, struct, sys, threading, time
conf = json.loads(sys.argv[1])
for fd in (3, 4, 5, 6):
    os.set_inheritable(fd, False)
# A new network namespace has its loopback down. gVisor's is up already, and it has no such ioctl.
if conf["up"]:
    try:
        s = socket.socket()
        name = lambda more: struct.pack("16sH14s", b"lo", more, b"")
        flags = struct.unpack("16sH", fcntl.ioctl(s, 0x8913, name(0))[:18])[1]
        fcntl.ioctl(s, 0x8914, name(flags | 1))
    except OSError:
        pass
    finally:
        s.close()
lock = threading.Lock()
def say(**news):
    with lock:
        os.write(1, (json.dumps(news) + "\n").encode())
def start(argv, env, files):
    return os.posix_spawnp(argv[0], argv, env, file_actions=files, setpgroup=0)
null = os.open("/dev/null", os.O_RDWR)
caller = start(conf["caller"], conf["env"], [(os.POSIX_SPAWN_DUP2, 4, 0), (os.POSIX_SPAWN_DUP2, 5, 1), (os.POSIX_SPAWN_DUP2, null, 2)])
os.close(4)
os.close(5)
program = 0
ended = {}
turn = threading.Condition()
def reap():
    # The namespace's first process is every orphan's parent.
    while True:
        try:
            pid, status = os.wait()
        except ChildProcessError:
            time.sleep(0.02)
            continue
        with turn:
            ended[pid] = os.waitstatus_to_exitcode(status)
            now = program
            turn.notify_all()
        if pid == now:
            say(news="exit", code=ended[pid])
        elif pid == caller:
            say(news="caller", code=ended[pid])
threading.Thread(target=reap, daemon=True).start()
# What the program's user has running, and its memory: read as the kernel tells it, not from who a file in /proc belongs to, which a process can change.
def owned():
    pids, kb = [], 0
    for pid in os.listdir("/proc"):
        if not pid.isdigit():
            continue
        try:
            with open("/proc/" + pid + "/status") as f:
                said = dict(line.split(":", 1) for line in f if ":" in line)
        except OSError:
            continue
        if said.get("Uid", "").split()[:1] == [str(conf["uid"])] and "Z" not in said.get("State", ""):
            pids.append(pid)
            kb += int(said.get("VmRSS", "0").split()[0])
    return pids, kb
# Only that user's own signal to "everybody" is sure to reach what it has forked meanwhile.
KILL = "import os,signal,sys\nos.setgroups([])\nos.setresgid(int(sys.argv[2]),int(sys.argv[2]),int(sys.argv[2]))\nos.setresuid(int(sys.argv[1]),int(sys.argv[1]),int(sys.argv[1]))\nfor s in (signal.SIGSTOP,signal.SIGKILL):\n try:\n  os.kill(-1,s)\n except ProcessLookupError:\n  pass\n"
def clear():
    for _ in range(50):
        if not owned()[0]:
            return True
        pid = start([sys.executable, "-I", "-S", "-c", KILL, str(conf["uid"]), str(conf["gid"])], {}, [(os.POSIX_SPAWN_DUP2, null, 0), (os.POSIX_SPAWN_DUP2, null, 1), (os.POSIX_SPAWN_DUP2, null, 2)])
        with turn:
            turn.wait_for(lambda: pid in ended, 5)
    return False
def watch():
    while True:
        time.sleep(0.1)
        kb = owned()[1]
        if kb > conf["memoryKb"]:
            say(news="memory", kb=kb)
            clear()
if conf["uid"] is not None:
    threading.Thread(target=watch, daemon=True).start()
def stop():
    if conf["uid"] is not None:
        return clear()
    if program and program not in ended:
        os.killpg(program, signal.SIGKILL)
        with turn:
            turn.wait_for(lambda: program in ended, 5)
    return True
for line in sys.stdin:
    order = json.loads(line)
    if order["do"] == "start":
        with turn:
            given = os.memfd_create("stdin", os.MFD_CLOEXEC)
            os.write(given, order["stdin"].encode())
            os.lseek(given, 0, 0)
            program = start(conf["program"] + order["args"], {**conf["env"], **order["env"]}, [(os.POSIX_SPAWN_DUP2, given, 0), (os.POSIX_SPAWN_DUP2, 3, 1), (os.POSIX_SPAWN_DUP2, 6, 2)])
            os.close(given)
        say(news="started")
    elif order["do"] == "stop":
        say(news="stopped", clean=stop())
    elif order["do"] == "mark":
        # After all that has been written so far. The word is the judge's own, new each time, and never shown to the program.
        os.write(3, order["word"].encode())
        os.write(6, order["word"].encode())
# The judge has closed the box. In namespaces the end of this process is everyone's; without them, not.
stop()
if caller not in ended:
    os.killpg(caller, signal.SIGKILL)
`;

/**
 * The caller: under a uid of its own, it sends what it is told to 127.0.0.1 and hands back what came, as it came. It
 * judges nothing. What answers it is hostile: every answer has a size, and a clock that a drop at a time does not wind.
 */
export const CALLER = String.raw`
import base64, http.client, json, socket, sys, threading, time
HOST = "127.0.0.1"
def wait(order):
    until = time.monotonic() + order["ms"] / 1000
    while time.monotonic() < until:
        try:
            socket.create_connection((HOST, order["port"]), 1).close()
            return True
        except OSError:
            time.sleep(0.02)
    return False
def ask(port, request, ms, cap):
    began = time.monotonic()
    late = []
    link = http.client.HTTPConnection(HOST, port, timeout=ms / 1000)
    def cut():
        late.append(1)
        try:
            link.sock.shutdown(socket.SHUT_RDWR)
        except (AttributeError, OSError):
            pass
    clock = threading.Timer(ms / 1000, cut)
    clock.daemon = True
    clock.start()
    try:
        link.putrequest(request["method"], request["path"], skip_host=True, skip_accept_encoding=True)
        for name, value in request["headers"]:
            link.putheader(name, value.encode("utf-8"))
        link.endheaders(base64.b64decode(request["body"]) if request["body"] is not None else None)
        answer = link.getresponse()
        body = answer.read(cap + 1) if request["method"] != "HEAD" else b""
        if late:
            return {"error": "late"}
        if len(body) > cap:
            return {"error": "long"}
        # Read by the piece, Python does not say that the rest never came.
        if request["method"] != "HEAD" and answer.length:
            return {"error": "closed"}
        return {"status": answer.status, "headers": answer.getheaders(), "body": base64.b64encode(body).decode(), "ms": round((time.monotonic() - began) * 1000)}
    except TimeoutError:
        return {"error": "late"}
    except ConnectionRefusedError:
        return {"error": "refused"}
    except (OSError, http.client.HTTPException, ValueError) as error:
        return {"error": "late" if late else "closed" if isinstance(error, (ConnectionError, http.client.RemoteDisconnected, http.client.IncompleteRead)) else "bad"}
    finally:
        clock.cancel()
        link.close()
for line in sys.stdin:
    order = json.loads(line)
    if order["do"] == "wait":
        said = {"up": wait(order)}
    else:
        requests = order["requests"]
        answers = [None] * len(requests)
        def one(i):
            answers[i] = ask(order["port"], requests[i], order["ms"], order["cap"])
        many = [threading.Thread(target=one, args=(i,)) for i in range(len(requests))]
        for t in many:
            t.start()
        for t in many:
            t.join()
        said = {"answers": answers}
    sys.stdout.write(json.dumps(said) + "\n")
    sys.stdout.flush()
`;
