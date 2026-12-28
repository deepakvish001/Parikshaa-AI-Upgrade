Every evening the label desk's server is told to stop with the signal `SIGTERM`, and half a label comes out of the printer. **Finish `closeWhenTold(server, database, limitMs)` in `closing.js`.** It is called once, before the server listens.

When the program gets `SIGTERM`, or `SIGINT` (Ctrl+C):

1. **The door closes at once.** A new caller is turned away: nobody listens on the port any more.
2. **What is under way is finished.** Every request that has begun gets its whole answer.
3. **Then the database is closed**, with `await database.close()`, and only once. A label under way needs it.
4. **Then the program ends** with exit code **0**.

**The limit.** All of this may take `limitMs` milliseconds from the signal. If it is not done by then, whatever the reason, the program ends with exit code **1**.

**Two more things**

- Browsers keep their line open after an answer, for the next question. A line on which nothing is under way must not hold the program up, also when its last answer was finished after the signal.
- The signal may come a second time while the desk is closing. That changes nothing.

`evening.js` plays one evening and says how it went: `node evening.js one-label`

```
label 4: whole
late caller: turned away
database: closed
```

`desk.js` is a plain `node:http` server; there are no packages.
