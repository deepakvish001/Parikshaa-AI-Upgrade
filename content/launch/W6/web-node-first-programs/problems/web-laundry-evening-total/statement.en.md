In the evening Salma writes down every bag of the Sarayu hostel's laundry: the room, one space, the number of pieces. `evening.txt` is such a list:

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

**The list.** The `<` in the command pours the file into the program's **standard input**. `readFileSync(0, "utf8")` reads all of it and gives you one long text. The 0 stands for standard input, and `"utf8"` says that you want text.

- Blank lines may stand anywhere. They are no bags.
- The list may come from a Windows computer. There a line ends with `\r\n`, not with `\n` alone.
- The last line may end with a line end, or without one.
- An empty list is fine: 0 bags, 0 pieces, ₹0.

Every other line is a right one.

**The rate.** It is not in the list. Tenzin sets it on the computer, as an **environment variable**. A program finds these in `process.env`, by name and always as text. `process.env.LAUNDRY_RATE` is the price of one piece in whole rupees. When it is not set, you get `undefined`, and a piece costs ₹8. On a festival washing is free, and it is set to `0`.
