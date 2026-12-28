Salma's laundry has an old scale, and its program knows no promises. **Write `weighBag` in `scale.js`, and finish `desk.js`**, which uses it.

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

The error comes first. When all went well it is `null`, and `kg` is the weight. When it failed, `error` is an `Error` and there is no `kg`.

**`weighBag(bag)`** gives back a **promise** for the weight. When the scale fails, the promise fails with the scale's own error. Another program of the laundry uses `weighBag` too, so it prints nothing itself. You make a promise by hand like this:

```js
new Promise((resolve, reject) => { /* … */ });
```

Call `resolve(value)` when the answer is there, `reject(error)` when it failed.

**`desk.js`** gets one bag and does this:

- A weight goes to standard output, as above. An empty bag weighs 0, and that is a weight: `B-15: 0 kg`.
- A failure gives one line on standard error, the bag and the error's `message`, such as `D-40: no such bag`. The exit code is then 1.
- In every case `switchOff()` is called once, at the very end. It prints its line itself. A scale that is already off weighs nothing.
