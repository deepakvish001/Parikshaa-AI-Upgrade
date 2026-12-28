import re
import sys


def main():
    rows = sys.stdin.read().split("\n")
    e, c, q = map(int, rows[0].split())
    endings = set(rows[1].split())
    jar = [rows[2 + i].split() for i in range(c)]
    known = {}

    def site(host):
        if host not in known:
            fits = [host[m:] for m in [0] + [d.end() for d in re.finditer(r"\.", host)] if host[m:] in endings]
            tail = max(fits, key=len) if fits else host.rpartition(".")[2]
            front = host[:len(host) - len(tail)].rstrip(".")
            known[host] = front.rpartition(".")[2] + "." + tail if front else host
        return known[host]

    def take(address):
        scheme, host = re.match(r"(https?)://([^:]+)", address).groups()
        return scheme, site(host)

    out = []
    for i in range(q):
        method, kind, came, goes = rows[2 + c + i].split()
        target = take(goes)
        foreign = came != "-" and take(came) != target
        allowed = {"none"}
        if not foreign:
            allowed |= {"lax", "strict"}
        elif kind == "move" and method not in ("POST", "PUT", "PATCH", "DELETE"):
            allowed.add("lax")
        sent = []
        for name, word, secure in jar:
            word = word.lower()
            word = word if word in ("none", "strict") else "lax"
            if word in allowed and (target[0] == "https" if secure == "yes" else word != "none"):
                sent.append(name)
        out.append(" ".join(sent) or "none")
    print("\n".join(out))


main()
