import sys


def count_walks(a):
    # Return the number of walks until the queues never decrease from left to right.
    stack = []
    for x in a:
        total, size = x, 1
        while stack and -(-stack[-1][0] // stack[-1][1]) > total // size:  # viz: join
            left_total, left_size = stack.pop()
            total += left_total
            size += left_size
        stack.append((total, size))  # viz: push
    walks = pos = 0
    for total, size in stack:
        q, extra = divmod(total, size)
        walks += q * (size * (2 * pos + size + 1) // 2)
        walks += extra * (2 * (pos + size) - extra + 1) // 2
        pos += size
    for i, x in enumerate(a, 1):
        walks -= i * x
    return walks


def main():
    data = sys.stdin.read().split()
    print(count_walks([int(x) for x in data[1:]]))


main()
