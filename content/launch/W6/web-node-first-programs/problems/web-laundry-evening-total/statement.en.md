**Write `laundry.js`** to total a list from standard input, a line being the room, a space, the pieces. `evening.txt` is one:

```
A-12 5
C-3 11

B-20 7
```

**Write `laundry.js`** so that `node laundry.js < evening.txt` prints:

```
Bags: 3
Pieces: 23
To collect: ₹184
```

**The list.** `<` pours the file into **standard input**. `readFileSync(0, "utf8")` reads it all as one long text (0 is standard input, `"utf8"` means text).

- Blank lines may stand anywhere. They are no bags.
- The list may come from a Windows computer. There a line ends with `\r\n`, not with `\n` alone.
- The last line may end with a line end, or without one.
- An empty list is fine: 0 bags, 0 pieces, ₹0.

Every other line is a right one.

**The rate** is not in the list. It is an **environment variable**, found in `process.env` by name, always as text. `process.env.LAUNDRY_RATE` is the price of one piece in whole rupees. When it is not set, you get `undefined`, and a piece costs ₹8. On a festival washing is free, and it is set to `0`.
