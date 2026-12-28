import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
base = ["/news", "/news/sport", "/n", "/news?page=2", "/", "/constructor", "/rates", "/notice"]
urls = (base + ["/p/%d" % i for i in range(m)])[:m]
VARY = ["-", "accept-language", "accept-language,accept-encoding", "*", "accept", "accept-language,accept,accept-encoding"]
VALUES = {"accept-language": ["hi", "en", "none", "ta"], "accept-encoding": ["gzip", "br", "none"], "accept": ["text/html", "hi", "none"], "user-agent": ["phone", "desk"]}
top = 1000000000
vary = {}
for u in urls:
    vary[u] = rng.choice(VARY)
    if kind == "vary":
        vary[u] = rng.choice([VARY[1], VARY[2], VARY[4], VARY[5]])
    if kind == "plain":
        vary[u] = "-"
    if kind == "star":
        vary[u] = rng.choice(["*", "-"])
version = {}
state = {}


def span():
    if kind == "huge":
        return rng.choice([0, 1, top, top - 1, rng.randint(0, top)])
    if kind == "swr":
        return rng.choice([0, 1, 2, 5, 10])
    return rng.choice([0, 0, 1, 2, 3, 5, 10, 20])


def put(now, u):
    if u not in version or rng.random() < 0.6:
        version[u] = "v%d" % rng.randint(1, 9)
    state[u] = (span(), span() if kind != "plain" else rng.choice([0, 3]))
    return "SET %d %s %s %d %d %d %s" % (now, u, version[u], rng.randint(1, 1000000 if kind == "huge" else 900), state[u][0], state[u][1], vary[u])


now = rng.randint(0, 5)
rows = []
fresh = list(urls)
last = {}
for i in range(n):
    if fresh and (not version or rng.random() < 0.3):
        rows.append(put(now, fresh.pop()))
        continue
    known = urls[len(fresh):]
    u = rng.choice(known)
    step = rng.choice([0, 0, 1, 1, 2, 3, 6])
    if kind == "huge":
        step = rng.randint(0, 2 * top // n)
    if rng.random() < 0.4 and u in last:
        life, swr = state[u]
        aim = last[u] + rng.choice([life, life - 1, life + swr, life + swr - 1])
        if now <= aim <= now + (60 if kind != "huge" else top // 20):
            step = aim - now
    now = min(top, now + step)
    p = rng.random()
    if p < 0.12:
        rows.append(put(now, u))
    elif p < (0.3 if kind == "send" else 0.17):
        code = rng.choice([200, 201, 204, 303, 399, 400, 404, 409, 500, 503])
        rows.append("SEND %d %s %s %d" % (now, u, rng.choice(["PUT", "POST", "DELETE"]), code))
    else:
        got = []
        for h in rng.sample(sorted(VALUES), 4):
            if rng.random() < (0.5 if kind != "plain" else 0.2):
                got.append("%s=%s" % (h, rng.choice(VALUES[h][:3])))
        rows.append(" ".join(["GET %d %s" % (now, u)] + got))
        last[u] = now
print(len(rows))
print("\n".join(rows))
