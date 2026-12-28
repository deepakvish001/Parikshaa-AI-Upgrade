Bhola brings the water cans to the four blocks of Sarayu hostel. In the morning the orders come as words, a block, a colon and the number of cans:

```
node cans.js A:12 B:0 D:x
```

**Finish `cans.js`.** For this command the good orders go to **standard output**:

```
Block A: 12
Block B: 0
```

and each bad one goes to **standard error**, with the word as it was typed:

```
Cannot read D:x
```

**A good order** is a block `A`, `B`, `C` or `D`, then a colon, then a whole number from 0, written in digits. A block that needs none says `B:0`. Any other word is bad: `E:3`, `C:2.5`, `B:-1`, and `B:` with nothing after the colon.

**All words are handled**, in the order in which they came. A bad one does not stop those after it.

**Why two ways out?** `console.log` writes to standard output, `console.error` to standard error. With `node cans.js A:12 D:x > orders.txt` only the first goes into the file. The message stays on the screen, where Bhola sees it.

**The exit code** tells the caller how it went. It is 0 if every order was good, and 1 if any was bad. `process.exitCode = 1` sets it, and the program goes on.

**With no words at all** standard output stays empty, standard error gets one line, `No orders`, and the exit code is 1.
