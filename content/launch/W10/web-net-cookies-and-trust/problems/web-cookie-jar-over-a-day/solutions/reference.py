import re
import sys

NUMBER = re.compile(r"[0-9]+", re.A)


def main():
    rows = sys.stdin.read().split("\n")
    jar = []  # [name, path, value, end or None], oldest first
    out = []
    for row in rows[1:1 + int(rows[0])]:
        time, _, rest = row.partition(" ")
        now = int(time)
        jar = [c for c in jar if c[3] is None or c[3] > now]
        if rest == "close":
            jar = [c for c in jar if c[3] is not None]
        elif rest == "show":
            out.append(" | ".join("%s=%s (%s)" % (c[0], c[2], c[1]) for c in jar) or "empty")
        else:
            pieces = [p.partition("=") for p in rest[4:].split(";")]
            name, value = pieces[0][0].strip(" "), pieces[0][2].strip(" ")
            told = [(a.strip(" ").lower(), v.strip(" ")) for a, _, v in pieces[1:]]
            ages = [int(v) for a, v in told if a == "max-age" and NUMBER.fullmatch(v[1:] if v[:1] == "-" else v)]
            dates = [int(v) for a, v in told if a == "expires" and NUMBER.fullmatch(v)]
            paths = [v for a, v in told if a == "path"]
            path = paths[-1] if paths and paths[-1][:1] == "/" else "/"
            end = now + ages[-1] if ages else dates[-1] if dates else None
            fresh = [name, path, value, end]
            spot = [i for i, c in enumerate(jar) if c[:2] == [name, path]]
            if end is not None and end <= now:
                for i in spot:
                    del jar[i]
            elif spot:
                jar[spot[0]] = fresh
            else:
                jar.append(fresh)
    print("\n".join(out))


main()
