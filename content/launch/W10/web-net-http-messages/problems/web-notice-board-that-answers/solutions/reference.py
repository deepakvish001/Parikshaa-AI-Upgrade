import sys


def number_of(path):
    """0 for the board, N for one notice, None for an unknown path."""
    parts = path.split("/")
    if parts == ["", "notices"]:
        return 0
    if len(parts) == 3 and parts[:2] == ["", "notices"] and parts[2].isdigit() and parts[2][0] != "0":
        return int(parts[2])
    return None


def main():
    rows = sys.stdin.read().split("\n")
    texts = {}
    top = 0
    for row in rows[1:int(rows[0]) + 1]:
        method, path, text = (row.split(" ", 2) + [""])[:3]
        n = number_of(path)
        if n is None:
            print("404")
            continue
        allowed = ["GET", "HEAD", "POST"] if n == 0 else ["GET", "HEAD", "PUT", "DELETE"]
        if method not in allowed:
            print("405 | Allow: " + ", ".join(allowed))
        elif method == "POST":
            top += 1
            texts[top] = text
            print("201 | Location: /notices/%d" % top)
        elif method == "PUT":
            print("200" if n in texts else "201")
            texts[n] = text
            top = max(top, n)
        elif n and n not in texts:
            print("404")
        elif method == "DELETE":
            del texts[n]
            print("204")
        else:
            body = texts[n] if n else str(len(texts))
            answer = "200 | Content-Length: %d" % len(body)
            print(answer + " | " + body if method == "GET" and body else answer)


main()
