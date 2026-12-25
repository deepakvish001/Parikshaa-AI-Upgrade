import sys


def best_batch(sizes, queries):
    # queries is a list of (n, last). Return the answer for each query.
    order = sorted(sizes)
    top = max(n for n, _ in queries)
    one = [0] * (top + 1)
    two = [0] * (top + 1)
    for x in range(1, top + 1):
        for s in order:
            if s > x:
                break
            y = x - s
            if one[y] == 0 or (one[y] == s and two[y] == 0):
                if one[x] == 0:
                    one[x] = s
                else:
                    two[x] = s
                    break
    answer = []
    for n, last in queries:
        one = [0] * (n + 1)
        two = [0] * (n + 1)
        for x in range(1, n + 1):
            for s in order:
                if s > x:
                    break
                y = x - s
                if one[y] == 0 or (one[y] == s and two[y] == 0):
                    if one[x] == 0:
                        one[x] = s
                    else:
                        two[x] = s
                        break
        pick = one[n] if one[n] != last else two[n]
        reply = pick if pick else -1
        answer.append(reply)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    sizes = [int(x) for x in data[2:2 + m]]
    queries = [(int(data[2 + m + 2 * i]), int(data[3 + m + 2 * i])) for i in range(q)]
    print(*best_batch(sizes, queries), sep="\n")


main()
