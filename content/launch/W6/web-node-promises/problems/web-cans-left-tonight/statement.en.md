Every evening Bhola counts the full water cans in the blocks of Sarayu hostel. The program asks for each block's number, but it prints something else. **Finish `evening.js`.**

```
node evening.js A C D
```

must print a line for each block, then the total:

```
A: 14
C: 9
D: 6
Total: 29
```

**Where the numbers come from**

`cansLeft("A")` from `store.js` is an `async` function: its answer comes later, when Bhola has counted. What it gives back at once is a **promise**, a thing that will hold the answer. Put `await` before the call, and your program waits there until the answer is in and gets the number itself:

```js
const cans = await cansLeft("A");
```

In a module, `await` may stand outside every function, and also inside a `for` loop.

**The rules**

- The lines come in the order in which the blocks were typed.
- The total comes last, once, after every block has answered. How long a block takes is different each evening: one may answer at once, another needs ten times as long.
- A block with no cans left is printed too: `B: 0`.
- With no block typed, only `Total: 0` is printed.

The numbers are in `stock.js`, and they change every day.
