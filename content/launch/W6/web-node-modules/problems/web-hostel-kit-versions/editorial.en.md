## The idea

Two files speak about versions, and they answer different questions. `package.json` says what you would **accept**. `package-lock.json` says what you **got**. The range is a wish, the lock is a receipt.

## What the signs promise

A version has three numbers: a change that breaks old users, something new, a repair.

- `^1.2.0` takes new things and repairs, but never the next first number. This is what `npm install` writes by itself.
- `~3.1.0` takes repairs only.
- `2.0.5` takes nothing else.

Before `1.0.0` a package is still finding its shape, and even the second number may break things. So `^0.3.1` stays inside `0.3`. (`^0.0.3` is stricter still: it accepts only itself.)

## Step by step

**1. Which packages.** Put both lists into one object, the second only without `--omit=dev`. Spreading a missing list adds nothing, so no `if` is needed for that.

**2. The locked version** is simply read. Nothing is worked out: that is the whole point of a lock.

**3. The newest one.** Keep the versions the range accepts, then compare them part by part, as numbers:

```js
return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
```

The first difference that is not 0 decides.

## Common mistakes

- **Plain `sort()`.** It compares text, letter by letter, and the text `1.9.0` comes after `1.11.2`.
- **Taking the last one published.** A repair for an old version can come out after a much newer one.
- **Reading the installed version out of the range.** `^1.2.0` only says where to begin.
- **`^` treated alike from `0`.** Then `0.4.0` slips in and may break the kit.

## At work

`npm install` may change the lock file. `npm ci` never does: it deletes `node_modules`, installs what the lock says, and stops with an error if the lock and `package.json` disagree. So the lock file is committed with the code, and servers and test machines run `npm ci`. "It works on my machine" then means the same versions everywhere.

A server runs `npm ci --omit=dev`. Test tools and checkers belong under `devDependencies` (`npm install --save-dev`); whatever the running program imports belongs under `dependencies`. Put it in the wrong list, and the program stops on the server only.

Real programs leave this comparison to the package `semver`.

## The whole solution

[[code-tabs]]
