**Write `weighBag` in `scale.js`, and finish `desk.js`**, which uses it to print a laundry bag's weight.

```
node desk.js A-12
```

```
A-12: 4.5 kg
Scale switched off
```

**The old scale** wants a function, a callback, and calls it once when it is ready:

```js
weigh("A-12", (error, kg) => { /* … */ });
```

On success `error` is `null` and `kg` is the weight. On failure `error` is an `Error` and there is no `kg`.

**`weighBag(bag)`** returns a **promise** for the weight, which rejects with the scale's own error. Another program uses it too, so it prints nothing. A promise is made like this:

```js
new Promise((resolve, reject) => { /* … */ });
```

Call `resolve(value)` on success, `reject(error)` on failure.

**`desk.js`** gets one bag and does this:

- A weight goes to standard output, as above. An empty bag weighs 0, and that is a weight: `B-15: 0 kg`.
- A failure gives one line on standard error, the bag and the error's `message`, such as `D-40: no such bag`, and exit code 1.
- Always call `switchOff()` once, at the very end. It prints its own line. A switched-off scale weighs nothing.
