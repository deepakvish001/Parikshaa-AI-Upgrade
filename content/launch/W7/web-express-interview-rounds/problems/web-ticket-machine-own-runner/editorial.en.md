## The idea

A runner is a **list and a place in it**. `use`, `get` and `post` only add to the list. When a request comes, we look for the next step that fits, call it, and hand it a `next` that goes on from there. An error is one more thing we carry along: with it, only the functions for errors fit.

The design question is what `next` remembers. If all functions of a request share one counter, a second call moves that counter on and the rest runs again. So each function gets **a `next` of its own**, which knows its place and works once.

## Step by step

**1. One list, one kind of step.** Path, method and function lie in one list, in the order they came. Two lists, one for `use` and one for routes, would lose that order.

**2. Does it fit?** The path is what stands before `?`. Under `/tickets` means equal, or beginning with `/tickets/`. The slash keeps `/tickets2` out. A function for errors is known by `fn.length === 4`.

**3. A `next` for one function.**

```js
let passedOn = false;
const next = (problem) => {
  if (passedOn) throw new Error("next() was called twice by one function");
  passedOn = true;
  req.url = whole;
  runFrom(at + 1, problem);
};
```

**4. The path.** Keep the whole `req.url` before the cut, and put it back in `next`, on the good way and with an error. A function that answers never calls `next`, and then nobody needs it.

**5. Three errors, one place.** With `await` inside `try`, a throw and a rejected promise land in the same `catch`. From there the error goes to `next(problem)`. If the function has passed on already, or the answer has ended, the error can only be written to the log.

**6. A runner inside a runner.** The inner one is just a function with `(req, res, next)`. At the end of its list it calls the `next` it was given. Only the outermost one got none, and that one answers `404` or `500`.

Express works in the same way. There too the four parameters mark a function for errors, and since version 5 a rejected promise reaches it by itself.

## Common mistakes

- **One counter for all.** The second call starts the function after the next one, while the next one is still busy.
- **`try` without `await`.** It catches a throw, but the promise is rejected later, when `try` is long over. Node then stops the whole server.
- **The path cut and not put back.** All is well until the inner runner finds nothing: the functions after it see `/9` in place of `/tickets/9`.
- **`startsWith("/tickets")` alone.** `/tickets2` goes in too.

## The whole solution

[[code-tabs]]
