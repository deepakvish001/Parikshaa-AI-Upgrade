import sys


asked = 0
N = K = 0
WEIGHT = []


def ask(i):
    # The weight of box i. At most 2k - 1 calls.
    global asked
    asked += 1
    if asked > 2 * K - 1 or not 1 <= i <= N:
        print("Too many questions")
        sys.exit(0)
    return WEIGHT[i]


def lightest_boxes(n, k):
    # Return the weights of the k lightest boxes in increasing order.
    # TODO: your code here
    return []


def main():
    global N, K, WEIGHT
    data = sys.stdin.read().split()
    N, K = int(data[0]), int(data[1])
    WEIGHT = [0] + [int(x) for x in data[2:]]
    # call lightest_boxes(N, K) and print
    pass


import heapq

main()
