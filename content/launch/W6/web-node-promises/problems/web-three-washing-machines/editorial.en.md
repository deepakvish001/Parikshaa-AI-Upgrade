## The idea

You know two ways: one after another, and all together. Most real work lies between them: **a few at a time**.

Do not think about the bags. Think about the machines. A machine does one simple thing: take the next bag, wash it, take the next, until none is left. That is a plain loop with `await`, one after another. Start three such loops, and three bags are in at any moment.

## Step by step

**1. One shared counter.** All loops read the same `next`:

```js
const place = next;
next += 1;
```

Can two machines take the same bag? No. JavaScript runs one piece of code at a time and changes over only at an `await`. There is none between these two lines.

**2. The place is the memory.** Each machine writes its slip to `slips[place]`. So it does not matter which bag is ready first, or that room A-12 has sent two.

**3. `try` inside the loop.** An error belongs to one bag. It is caught, noted, and the loop goes on.

**4. Wait for the machines, not for the bags.** `Array.from({ length: machines }, runMachine)` starts the loops, and `Promise.all` waits until each has found the pile empty. With no bags they end at once.

## The other way: `Promise.race`

Keep the running washes in a `Set`; each one takes itself out when it ends. When the `Set` is full, wait for the first to end:

```js
if (running.size >= machines) await Promise.race(running);
```

`Promise.race` settles with whichever promise settles first, good or bad. So catch the error of each wash before it goes into the `Set`.

## Common mistakes

- **Batches of three.** Two machines stand empty until the slowest bag of the batch is out. The fourth bag then says `3 out`.
- **`await running.shift()`.** This waits for the oldest bag, not for the first free machine.
- **`slips.push(…)`.** The slips come in the order of finishing, on the wrong bags.
- **`try` around the whole loop.** After one bad bag that machine stops for the evening. Three bad bags, and the rest are never washed.

At work this is how you send 5,000 mails or resize 800 photos without knocking the other server over. People often use a small package such as `p-limit`; now you know what is in it.

## The whole solution

[[code-tabs]]
