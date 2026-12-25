import sys


def plan_counts(n, a, coach, value):
    # coach[k] (1-based) gets value[k] free berths. Return the list of answers.
    mod = 1000000007
    now = list(a)
    product, zeros = 1, 0
    for x in now:
        if x == 0:
            zeros += 1
        else:
            product = product * x % mod
    answers = []
    for i, v in zip(coach, value):
        old = now[i - 1]
        if old == 0:
            zeros -= 1
        else:
            product = product * pow(old, mod - 2, mod) % mod
        if v == 0:
            zeros += 1
        else:
            product = product * v % mod
        now[i - 1] = v
        answers.append(0 if zeros else product)  # viz: change
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    coach = [int(x) for x in rest[0::2]]
    value = [int(x) for x in rest[1::2]]
    print("\n".join(map(str, plan_counts(n, a, coach, value))))


main()
