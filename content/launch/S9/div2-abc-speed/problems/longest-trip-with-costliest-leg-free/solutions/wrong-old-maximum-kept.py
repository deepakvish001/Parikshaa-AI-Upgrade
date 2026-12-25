import sys


def longest_trip(n, b, fare):
    # fare[i] is the fare of leg i. Return the longest number of legs she can ride.
    big = [0] * n
    head = tail = 0
    left = total = best = ever = 0
    for right in range(n):
        total += fare[right]
        ever = max(ever, fare[right])
        while tail > head and fare[big[tail - 1]] <= fare[right]:
            tail -= 1
        big[tail] = right
        tail += 1
        while total - ever > b and left < right:
            total -= fare[left]  # viz: drop
            if big[head] == left:
                head += 1
            left += 1
        best = max(best, right - left + 1)  # viz: keep
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_trip(data[0], data[1], data[2:]))


main()
