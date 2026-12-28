## The idea

Some answers are not ready when you ask: a file on the disk, another computer, Bhola on the stairs. JavaScript does not stand still for them. The function gives back a **promise** at once, and the answer goes into that promise later.

A promise is like the token you get at a food counter. You hold something, but you cannot eat it yet. The starter printed the token: `A: [object Promise]`.

`await` says: wait here until the answer is in, then give me the answer.

## Step by step

**1. Wait for the number** and keep it in a variable. From there on it is an ordinary number, so you can print it and add it.

```js
const cans = await cansLeft(block);
```

**2. Use a plain `for` loop.** The loop stops at each `await` and goes on with the next block only after the answer. So the lines keep their order by themselves.

**3. Print the total after the loop.** When that line runs, every block has answered. With no blocks the loop does nothing, and the total is still 0.

## Common mistakes

- **`await` in one place only.** If you call `cansLeft` a second time for the sum, that call needs its own `await`. Without it you add a promise to a number and get text: `0[object Promise]`.
- **`forEach` with an `async` function.** Each of those functions waits, but `forEach` does not wait for them. It starts them all and returns. The total is printed first, and it is 0.
- **Waiting a fixed time,** with `setTimeout` and 100 ms. It works until one block is slow. Never guess how long an answer takes; the promise tells you when it is there.

When you see `[object Promise]` or `Promise { <pending> }` in your output, look for a missing `await`.

## Good to know

A function in which you write `await` must be marked `async`, and an `async` function always gives back a promise, even when it returns a plain number. That is why whoever calls it must wait too.

## At work

A forgotten `await` is one of the most common bugs in Node code. Often nothing crashes; a wrong value simply travels on.

## The whole solution

[[code-tabs]]
