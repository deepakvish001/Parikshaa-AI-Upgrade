At the weather post a lamp blinks for the night bus, and a heartbeat tells the valley that the post is awake. **Write `lamp.js`** with two functions.

**`createLamp(everyMs, blink)`** gives an object with two methods. A new lamp is dark.

| Call | What happens |
|---|---|
| `start()` | `blink()` is called every `everyMs` milliseconds, the first time after `everyMs` |
| `start(forMs)` | The same, but after `forMs` milliseconds the lamp goes out by itself |
| `stop()` | The lamp is dark: `blink` is not called again. It may come twice, before any `start`, or from inside `blink` |

- Every `start` begins afresh: the lamp never blinks double, and only the newest `start` says when it goes out.
- Several lamps may burn at once and never disturb each other.
- A dark lamp does not keep the program alive.

**`startHeartbeat(everyMs, beat)`** calls `beat()` every `everyMs` milliseconds while the program has something else to do. When that is done, the program ends by itself in spite of the heartbeat.

`main.js` plays a scene; `watchman.js` ends a program that lives on, with exit code 3. No check measures milliseconds.

**Example.** `node main.js stop` prints this and ends with exit code 0:

```
lamp: blink 1
lamp: blink 2
lamp: blink 3
lamp: stopped
```
