## The idea

A program has a life: it is born, it works, it dies. On a laptop only the middle counts. In front of real people the other two are just as much your work, so write the file in that order. In an interview, say the order aloud first. It shows that you have a plan, and what is missing if the time runs out.

## Step by step

**1. Settings first.** `openStore` stands after `readSettings`. Collect the names of all wrong settings and stop once, before anything is open.

**2. Listen at once.** `store.connect()` gets no `await`. The process is there from its first moment, and `/ready` asks `store.ping()` afresh each time.

**3. One function writes the log.** Every line goes through `log(level, message, fields)`. `req.path` has no `?` in it, so the phone number never gets that far.

**4. One way out.** `SIGTERM` and an accident need the same steps, so make one `stop()`:

```js
await new Promise((resolve) => server.close(resolve));
await store.close();
process.exit();
```

`process.exit()` without a number uses `process.exitCode`. That is 0, unless somebody has set it to 1. The timer of the limit starts before these lines, so it covers the store too. A flag lets the function begin only once.

**5. The error nobody caught.** The radio fails in a timer. The route has returned by then, so its `try` is over. Only the process hears of it:

```js
process.on("uncaughtException", (error) => {
  log("fatal", "uncaught", { error: error.message });
  process.exitCode = 1;
  stop();
});
```

A promise that fails with nobody waiting for it lands here as well, as long as you do not listen for `unhandledRejection` separately.

## Why not simply go on?

Because you do not know what is broken. Something stopped in the middle, perhaps with a record half changed. Such a server can give wrong answers for days. A fresh start is honest, and whoever watches the server starts it again when it sees exit code 1.

## Common mistakes

- **`process.exit(1)` straight after the log.** It cuts off customers who did nothing wrong.
- **Listening for the error and doing nothing.** Without your listener Node would at least have ended the program.
- **`parseInt` for settings.** It reads `500ms` as 500 and says nothing.

An interviewer may ask what is next: a request id in each line, and `/ready` saying no as soon as the end begins.

## The whole solution

[[code-tabs]]
