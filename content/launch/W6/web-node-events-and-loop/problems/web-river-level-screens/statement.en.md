In the dam's control room, screens are switched on and off all day. All hang on one river feed that never stops. **Write the two functions in `screens.js`.**

`feed` is an `EventEmitter`. It sends `"level"` with the metres, `"gate"` with the gate's state, and `"error"` with an `Error` when the radio fails. `print(line)` prints a line.

| Function | What it does |
|---|---|
| `watchFeed(feed, print)` | Called once, in the morning. Then every `"error"` prints `feed error: <the error's message>` **once**, whether no screen, one or several are open, and the program goes on |
| `openScreen(feed, name, print)` | The screen prints `<name>: 3.2 m` for a level and `<name>: gate open` for a gate. Screens print in the order they were opened. Returns a function that closes it |

**Closing a screen**

- It prints nothing more, and nothing of it stays on the feed.
- The other screens and the record book of `main.js` hear as before.
- Closing it a second time changes nothing. A new screen of the same name can be opened later.

`main.js` plays the steps of a day's file. `visits 30` opens and closes thirty screens. `count` prints the feed's listeners: with all screens closed it must be `listeners: level 1, gate 0` (the record book's one). Nothing may appear on standard error.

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
