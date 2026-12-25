import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    people = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    seen = {}

    def best(left):
        if left == 0:
            return 0
        if left not in seen:
            answer = None
            for i in range(n):
                if left >> i & 1:
                    give, take = people[i]
                    need = max(give, give - take + best(left ^ (1 << i)))
                    if answer is None or need < answer:
                        answer = need
            seen[left] = answer
        return seen[left]

    print(best((1 << n) - 1))


main()
