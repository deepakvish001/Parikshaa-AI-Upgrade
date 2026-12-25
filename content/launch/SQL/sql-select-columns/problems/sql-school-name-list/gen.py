# Args: seed students. Prints one big INSERT set for the school.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
names = ["Aman", "Bela", "Chirag", "Divya", "Esha", "Farhan", "Geeta", "Harsh", "Indu", "Jaya", "Karan", "Lata"]
rows = [f"({1000 + i}, '{rng.choice('ABCD')}', '{rng.choice(names)}', '{rng.choice(['Rampur', 'Sonpur', 'Kheda'])}')" for i in range(n)]
for i in range(0, n, 200):
    print("INSERT INTO students VALUES\n" + ",\n".join(rows[i:i + 200]) + ";")
