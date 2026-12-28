Once a year every gate of the dam at Bhairon Ghat is opened and shut again. An open gate floods the fields. **Write `inspect.js` and `last-words.js`.** `main.js` works through `day.txt` with them.

**`inspect(name, work)`**

- It opens the gate with `await openGate(name)` and calls `work(gate)`. `work` may be an async function or a plain one.
- When the work is over, well or badly, it awaits `gate.close()` once. Only then does the caller get the work's answer, or **the very error** the work threw.
- A gate that does not open is not closed: the caller gets `openGate`'s error.

**`keepLastWords()`**

`main.js` calls it once, at the start. From then on, when an error is caught by nobody, thrown in a timer or in a rejected promise:

- the line `crash: <message>`, with the error's message, is added at the end of `crash.txt`. Lines already there stay; if there is no such file, it is made.
- The program ends with exit code **1** and does nothing more.

**Example.** `day.txt` as given prints

```
gate 2 open
gate 2 shut
gate 2 level: 140
gate 5 open
gate 5 shut
not done: the rope snapped
day over
```

With the line `yard timer the lamp fell` (an error in a timer), `crash.txt` gets `crash: the lamp fell` and no later line is done.
