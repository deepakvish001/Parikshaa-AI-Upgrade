Salma has three washing machines and seven bags. The program puts all the bags in at once, which no laundry can do. **Write `washAll(bags, wash, machines)` in `laundry.js`** so that the machines are shared well.

```
node evening.js 3
```

The number is how many machines work tonight. The slips go to standard output:

```
A-12: 8 pieces clean
B-03: 5 pieces clean
C-21: 11 pieces clean
A-07: 4 pieces clean
D-14: 9 pieces clean
B-18: 6 pieces clean
D-02: Not washed: the zip is stuck
Slips: 7
```

For each bag that goes in, `machine.js` writes to standard error how many bags have come out by then:

```
A-12 in, 0 out
B-03 in, 0 out
C-21 in, 0 out
A-07 in, 1 out
D-14 in, 2 out
B-18 in, 3 out
D-02 in, 4 out
```

**The rules**

- `wash(bag)` starts one bag and gives a promise: a slip (a text), or an error.
- Never more than `machines` bags are in at once.
- Bags go in in the order of the list. The next one goes in as soon as **any one** machine is free.
- `washAll` gives a list with one text for each bag, in the order of `bags`: the slip, or `Not washed: ` and the error's `message`.
- A bag that fails also frees its machine. All other bags are still washed, however many fail.
- There may be fewer bags than machines, two bags from one room, or no bags at all. No bags give an empty list.
