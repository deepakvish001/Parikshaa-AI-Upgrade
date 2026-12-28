In the dam's control room, screens on one endless river feed are switched on and off all day. **Write the two functions in `screens.js`.**

`feed` is an `EventEmitter`. It sends `"level"` with the metres, `"gate"` with the gate's state, and `"error"` with an `Error`.

| Function | What it does |
|---|---|
| `watchFeed(feed, print)` | Called once. Then every `"error"` prints `feed error: <the error's message>` **once**, however many screens are open, even none, and the program goes on |
| `openScreen(feed, name, print)` | The screen prints `<name>: 3.2 m` for a level and `<name>: gate open` for a gate. Screens print in the order they were opened. Returns a function that closes it |

**Closing a screen**

- It prints nothing more, and nothing of it stays on the feed.
- The others and the record book of `main.js` hear as before.
- Closing twice changes nothing. The name can be opened again.

In a day's file `visits 30` opens and closes thirty screens. `count` prints the feed's listeners: `listeners: level 1, gate 0` when all are closed (the record book's one). Standard error stays empty.

`node main.js day.txt` prints:

```
record: 3.2 m
dam: 3.2 m
bridge: 3.2 m
dam: gate open
bridge: gate open
record: 3.4 m
bridge: 3.4 m
the day is over
```
