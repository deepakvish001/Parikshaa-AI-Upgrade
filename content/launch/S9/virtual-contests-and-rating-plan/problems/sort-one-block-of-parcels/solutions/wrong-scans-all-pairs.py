import sys


def count_rows(n, a):
    # a[i] is the weight at place i (0-based). Return the number of different rows.
    nxt = [n] * n
    st = []
    for i in range(n):
        while st and a[st[-1]] > a[i]:
            nxt[st.pop()] = i
        st.append(i)
    prv = [-1] * n
    st = []
    for i in range(n):
        while st and a[st[-1]] <= a[i]:
            st.pop()
        if st:
            prv[i] = st[-1]
        st.append(i)
    pairs = 1
    for i in range(n):
        for j in range(n):
            if nxt[i] <= j and i <= prv[j]:
                pairs += 1
    return pairs
    opens = [[] for _ in range(n)]
    stack = []
    for i in range(n):
        while stack and a[stack[-1]] > a[i]:
            opens[i].append(stack.pop())
        stack.append(i)
    tree = [0] * (n + 1)
    bigger = []
    total = 1
    for r in range(n):
        for left in opens[r]:
            k = left + 1
            while k <= n:
                tree[k] += 1
                k += k & -k
        while bigger and a[bigger[-1]] <= a[r]:
            bigger.pop()
        k = bigger[-1] + 1 if bigger else 0
        found = 0
        while k > 0:
            found += tree[k]
            k -= k & -k
        total += found  # viz: count
        bigger.append(r)
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    print(count_rows(n, a))


main()
