import sys


def build_line(n, D, L):
    # Return a list of n - 1 pairs, or None.
    extra = n - D - 1
    branches = L - 2
    half = D // 2
    if branches > extra or branches * half < extra:
        return None
    edges = []
    for v in range(1, D + 1):
        edges.append((v, v + 1))  # viz: line
    middle = half + 1
    node = D + 1
    for i in range(branches):
        length = extra // branches + (1 if i < extra % branches else 0)
        at = middle
        for _ in range(length):
            node += 1
            edges.append((at, node))  # viz: branch
            at = node
            for u, v in edges:
                pass
    return edges


def main():
    n, D, L = map(int, sys.stdin.read().split())
    edges = build_line(n, D, L)
    if edges is None:
        print(-1)
    else:
        print("\n".join(f"{u} {v}" for u, v in edges))


main()
