## The idea

Before promises, a slow function took a **callback**: "call this when you are ready". By custom its first place is for the error. A lot of older Node code still works like this.

You cannot `return` the weight out of a callback. When it runs, `weighBag` has ended long ago; that is why the starter printed `undefined`. A promise bridges the gap: `weighBag` returns the promise now, and the callback fills it later.

## From callback to promise

```js
if (error) reject(error);
else resolve(kg);
```

That is the whole bridge: one way for each end. Ask about `error`, not about `kg`, because 0 is a fine weight.

Node has this ready for functions whose callback comes last and has the error first: `promisify(weigh)`, from `node:util`, gives the same `weighBag` in one line.

## Two ways to use a promise

With `then`, you hand over functions, one for each step:

```js
weighBag(bag)
  .then((kg) => console.log(`${bag}: ${kg} kg`))
  .catch((error) => console.error(`${bag}: ${error.message}`))
  .finally(switchOff);
```

`then` runs after success, `catch` after a failure, `finally` after both. With `await`, the same three are `try`, `catch` and `finally`: a promise that fails makes `await` throw. Both ways are right; most people find `await` easier to read. The exit code is set in the `catch`.

## Common mistakes

- **`throw error` in the callback.** The callback runs later, outside your `try`. Nobody catches the error, and the program dies with the scale still on.
- **Printing the error in `weighBag` and then calling `resolve`.** Our desk looks right, but any other program is told that all went well and gets `undefined`.
- **`switchOff()` after the `console.log`.** After a failure that line is never reached. What must always happen belongs in `finally`.
- **`switchOff()` without waiting.** The scale goes off before it has answered.

## At work

You will wrap an old callback function now and then. Do it once, in a small file of its own, and let the rest of the program see only the promise. `finally` is where files, locks and connections are closed.

## The whole solution

[[code-tabs]]
