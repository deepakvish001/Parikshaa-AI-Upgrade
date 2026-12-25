import sys


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    pos = 2
    names = {}
    for _ in range(m):
        names[int(data[pos])] = data[pos + 1]
        pos += 2
    books = {}
    for _ in range(k):
        books.setdefault(int(data[pos]), []).append(data[pos + 1])
        pos += 2
    free = []
    for member in sorted(names):
        if member not in books:
            free.append(names[member])
            print(member, names[member], "-")
            continue
        for book in sorted(books[member]):
            print(member, names[member], book)
    print("free:", ",".join(free) if free else "none")


main()
