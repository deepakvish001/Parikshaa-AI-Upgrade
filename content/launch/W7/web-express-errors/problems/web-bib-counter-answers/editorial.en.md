## The idea

`giveBib` asks `getRunner`, and `getRunner` finds that there is no such runner. It cannot answer the caller itself: it has no `res`. So the starter handed the bad news back as `null`, `false` or a text, and each route had to know every one of them. One forgot, and the caller got a `500`.

`throw` does that work for you. It leaves all the functions in between at once. The error only has to **carry what the answer needs**: a status and a code.

## Step by step

**1. An error with a status.** A class of your own is an ordinary `Error` with two more fields:

```js
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
```

`NotFound`, `Conflict` and `BadRequest` only fill in their two values. Then the code reads like the rule: `throw new NotFound(…)`.

**2. Throw where you know it.** `getRunner` checks the id and the runner. `giveBib` and `returnBib` call it first, so each address has these two answers without another line. The routes keep only the good case.

**3. The unknown address.** For Express it is no error, only a request that no route took. A function behind all routes catches it and throws a `NotFound`. From there it goes the same way as the others.

**4. One place builds the shape.** The handler asks one question: is this error ours?

- **Yes:** its status, code and message were written for the caller.
- **No:** nobody planned it. `500`, `internal`, a fixed text for the caller, and the whole error in the log.

**5. Change last.** In `returnBib` the bib first goes back into the box, and only then is `bib` set to `null`. If the box fails, the runner still has the bib.

## Common mistakes

- **`error.code ?? "internal"`.** Errors of Node have a `code` too: `ENOENT`, `EIO`. Ask whether the error is yours, not whether it has some field.
- **`message: error.message` for every error.** The message of an unexpected error was written for you. It may hold a path or a piece of data.
- **`parseInt(id)`.** It reads `7b` as 7, and then you take the bib of the wrong runner. Look at the whole text.
- **`return new NotFound(…)`.** An error that is only returned stops nothing. The route sends it with `200` or `201`.

Many teams use the package `http-errors` for this. It is what Express itself uses inside.

## The whole solution

[[code-tabs]]
