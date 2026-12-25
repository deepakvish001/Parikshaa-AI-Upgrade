import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, x = data[0], data[1], data[2]
    posts = set(data[3:3 + n])
    limit = 6 * max(abs(v) for v in data[2:]) + 100
    seen = {x}
    todo = [x]
    while todo:
        v = todo.pop()
        for p in posts:
            w = 2 * p - v
            if -limit <= w <= limit and w not in seen:
                seen.add(w)
                todo.append(w)
    print("".join("Y" if y in seen else "N" for y in data[3 + n:]))


main()
