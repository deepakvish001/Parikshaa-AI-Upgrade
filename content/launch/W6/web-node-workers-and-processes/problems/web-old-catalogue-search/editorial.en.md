## The idea

There are two ways to start another program. `exec` takes one line of text and gives it to a **shell**, the program that reads what you type in a terminal. To a shell, `;`, `&`, `"` and `$( )` are orders. `execFile` starts the program itself and gives it a **list of arguments**. No shell reads them, so a sign in the text is only a sign. Text of a stranger belongs in that list, never in a line for the shell.

## Step by step

**1. Start it.** `promisify` turns the callback of `execFile` into a promise:

```js
const { stdout } = await run(process.execPath, ["old-search.js", "--", text]);
```

`process.execPath` is the Node that runs right now, so it works also where no `node` is on the path.

**2. The two dashes.** Without a shell, the old program itself still reads its arguments. `-2 Degrees` looks like an option to it, and it ends with 2. Worse, a stranger could switch on real options. Most programs, this one too, take everything after `--` as plain text.

**3. How it ended.** The promise is rejected for every exit code but 0. So look at the error:

- `error.code` is the exit code. 1 means "nothing found", and that is a good answer: `[]`.
- After a signal `error.code` is `null`, and `error.signal` holds its name, such as `"SIGKILL"`.

So ask for exactly 1 and throw the rest on. The lines printed before a kill are not the whole result; leave them.

## Common mistakes

- **Escaping quotes and staying with `exec`.** Then comes `$(touch hacked.txt)`, and next a backtick. You would have to know every sign of every shell.
- **`shell: true` in `execFile`.** This brings the shell back, and all its signs.
- **`error.code <= 1`.** `null <= 1` is `true` in JavaScript, so a killed program passes as "nothing found".
- **`catch { return []; }`.** The catalogue is broken, and the readers believe the library has no books.

`execFileSync` gives the same results, but nobody else is served until the old program ends.

## The whole solution

[[code-tabs]]
