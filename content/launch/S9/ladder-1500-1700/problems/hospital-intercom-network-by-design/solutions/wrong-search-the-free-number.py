import sys


def build_network(n, d, l):
    extra = l - 2
    spare = n - d - 1
    reach = d // 2
    if extra < 0 or spare < extra or spare > extra * reach:
        return []
    edges = [(i, i + 1) for i in range(1, d + 1)]
    middle = reach + 1
    room = d + 2
    for branch in range(extra):
        length = min(reach, spare - (extra - branch - 1))
        spare -= length
        last = middle
        for _ in range(length):
            while any(v == room for _, v in edges):
                room += 1
            edges.append((last, room))
            last = room
            room += 1
    return edges


def main():
    n, d, l = map(int, sys.stdin.read().split())
    edges = build_network(n, d, l)
    if not edges:
        print(-1)
        return
    print("\n".join(f"{u} {v}" for u, v in edges))


main()
