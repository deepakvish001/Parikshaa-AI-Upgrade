import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
abc = "abcdefghikmnoprstu"


def word(lo=2, hi=6):
    return "".join(rng.choice(abc) for _ in range(rng.randint(lo, hi)))


print(t)
for _ in range(t):
    big = kind == "long"
    path = "/" + "/".join(word() for _ in range(rng.randint(0, 8 if big else 2)))
    r = rng.random()
    query = ""
    if r < 0.55 or kind == "marks":
        query = "?" + "&".join(word(1, 4) + "=" + word(0, 4) for _ in range(rng.randint(0, 8 if big else 2)))
    if kind == "marks":
        query = rng.choice(["?", "??", "?a?b=1", "?x=/y?", "?" + word() + "?" + word(), "?q=http://a.test/?z=1", "", "?-"])
    host = word() + rng.choice([".test", ".example", ".canteen.test"])
    if rng.random() < (0.8 if kind == "port" else 0.2):
        host += ":" + str(rng.randint(1000, 9999))
    fields = []
    for _ in range(rng.randint(0, 9 if big else 4)):
        fields.append(rng.choice(["Accept: text/html", "X-Note: " + word() + ": " + word(), "User-Agent: Phone/1.0 (" + word() + ")", "Referer: http://" + word() + ".test:81/", "Accept-Language: hi, en", "X-" + word().capitalize() + ": " + word(1, 60 if big else 8)]))
    if kind == "trick" or rng.random() < 0.1:
        fields.append(rng.choice(["X-Forwarded-Host: " + word() + ".example", "X-Note: Host: " + word() + ".test", "X-Host: " + word()]))
    body = None
    if rng.random() < 0.5 or kind in ("body", "trick"):
        body = [word(1, 9)] + [rng.choice(["", word(), "Host: " + word() + ".example", "Rice: 2", "GET /" + word() + " HTTP/1.1", "tea and " + word()]) for _ in range(rng.randint(0, 7 if big else 4))]
        rng.shuffle(body)
        size = sum(len(b) for b in body) + 2 * (len(body) - 1)
        fields.append("Content-Length: " + str(size))
    fields.append("Host: " + host)
    if kind != "last":
        rng.shuffle(fields)
    if kind == "bare":
        fields, body = ["Host: " + host], None
    method = rng.choice(["GET", "HEAD", "DELETE", "OPTIONS"] if body is None else ["POST", "PUT", "PATCH"])
    rows = [method + " " + path + query + " HTTP/1.1"] + fields + [""] + (body or [])
    print(len(rows))
    print("\n".join(rows))
print("end")
