In a dam's control room some notices may not wait their turn. **Write three functions in `notices.js`.** Each has `fn` called once, never while the present code is still running.

| Function | When `fn` is called |
|---|---|
| `atOnce(fn)` | Right after the running code has ended, before any waiting promise |
| `soon(fn)` | In one row with the waiting promises: first come, first served |
| `later(fn)` | Only when none of these waits any more, however long a chain of promises is |

Two calls of the same function keep their order. A `later` notice may put up `atOnce` and `soon` notices and promises itself: they all come before the next `later` notice. `atOnce` is never called from inside a promise or a `soon` notice.

`main.js` does the lines of `plan.txt` in one go: `now` prints straight away, `promise` in a `.then`; `round` calls an async function that prints, awaits, and prints again.

**Example.** `plan.txt` as given

```
later tea for the night shift
promise level noted
soon gate two checked
round Ravi
atOnce siren tested
now lamp on
```

prints

```
Ravi sets out
lamp on
siren tested
level noted
gate two checked
Ravi is back
tea for the night shift
```
