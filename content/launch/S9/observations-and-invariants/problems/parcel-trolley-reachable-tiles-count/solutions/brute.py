import sys


def main():
    data = sys.stdin.read().split()
    for q in range(int(data[0])):
        a, b, W, H = (int(x) for x in data[1 + 4 * q:5 + 4 * q])
        edge = 2 * (a + b) + max(W, H)
        moves = [(a, b), (a, -b), (-a, b), (-a, -b), (b, a), (b, -a), (-b, a), (-b, -a)]
        seen = {(0, 0)}
        todo = [(0, 0)]
        while todo:
            x, y = todo.pop()
            for dx, dy in moves:
                nx, ny = x + dx, y + dy
                if -edge <= nx <= edge and -edge <= ny <= edge and (nx, ny) not in seen:
                    seen.add((nx, ny))
                    todo.append((nx, ny))
        print(sum(1 for x, y in seen if 0 <= x <= W and 0 <= y <= H))


main()
