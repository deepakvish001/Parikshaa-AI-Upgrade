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
    heap = [(ask(1), 1)]
    taken = []
    while len(taken) < k:
        best = 0
        for at in range(1, len(heap)):
            if heap[at][0] < heap[best][0]:
                best = at
        weight, box = heap[best]
        heap[best] = heap[-1]
        heap.pop()
        taken.append(weight)  # viz: take
        if len(taken) < k:
            for child in (2 * box, 2 * box + 1):
                if child <= n:
                    heap.append((ask(child), child))
    return taken


def main():
    global N, K, WEIGHT
    data = sys.stdin.read().split()
    N, K = int(data[0]), int(data[1])
    WEIGHT = [0] + [int(x) for x in data[2:]]
    print(*lightest_boxes(N, K))


import heapq

main()
