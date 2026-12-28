## The idea

A promise is not the work. It is a slip for work that has **already begun**. The call begins when you write `askPlates("A")`; `await` only waits for its answer.

So the place of `await` decides everything. If it stands in the loop, the next call cannot begin before the last one is over, and the waits add up: 180 + 60 + 240 + 120 ms. If you start all the calls first and wait afterwards, you wait only as long as the slowest one, 240 ms.

## Step by step

**1. Start them all.** `map` calls `askPlates` for every block without waiting and gives a list of promises:

```js
const calls = blocks.map((block) => askPlates(block));
```

**2. Wait for the whole list, with one tool.**

- `Promise.all` says "I need every one". The first rejection ends the wait, and you lose the good answers too.
- `Promise.allSettled` says "tell me how each one went". It never rejects.

Raju can cook without block C, so `allSettled` fits.

**3. Print.** Both tools keep the order of the list, not the order of arrival. Place `i` of the answers belongs to `blocks[i]`.

Just as good: give each call its own `catch` inside `map`, then use `Promise.all`. After that, no promise in the list can reject.

## Common mistakes

- **`blocks.forEach(async …)`.** `forEach` throws away the promises it gets back, so nobody waits. `Total: 0` is printed first.
- **Printing inside `map`.** The lines then come in the order in which the blocks answer.
- **Starting all, then `await` with `try` in a loop.** It looks safe. But while you wait for A, block C may reject, and nobody is listening to it yet. Node ends the program for such an unhandled rejection. `allSettled` listens to all of them from the start.

At work you meet this on every page that asks three services at once: `all` when the page is useless without one of them, `allSettled` when it can show the rest. If the second question needs the first answer, one after another is right.

## The whole solution

[[code-tabs]]
