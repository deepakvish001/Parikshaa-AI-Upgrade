import sys


def main():
    rows = sys.stdin.read().split("\n")
    m, q = map(int, rows[0].split())
    answers = {}
    for row in rows[1:m + 1]:
        address, status, location = row.split()
        cut = address.split("/", 3)
        origin = cut[0] + "//" + cut[2]
        if status in ("301", "302", "303", "307", "308") and location != "-":
            if location[0] == "/":
                goal, moved = origin + location, False
            else:
                goal = location
                moved = location.split("/", 3)[:3] != cut[:3]
            answers[address] = (status, goal, moved)
        else:
            answers[address] = (status, None, False)
    plain = ("200", None, False)
    to_get = {"301": {"POST"}, "302": {"POST"}, "303": {"POST", "PUT", "PATCH", "DELETE"}, "307": set(), "308": set()}
    out = []
    for row in rows[m + 1:m + 1 + q]:
        method, address, body, key = row.split()
        for _ in range(21):
            status, goal, moved = answers.get(address, plain)
            if goal is None:
                out.append(" ".join((status, method, address, body, key)))
                break
            if method in to_get[status]:
                method, body = "GET", "no"
            if moved:
                key = "no"
            address = goal
        else:
            out.append("too many")
    print("\n".join(out))


main()
