## The idea

The page tells a small story before it is true: the pledge stands there although nobody has saved it. That is fine as long as the page can always go back. So keep two things apart: **what the server has answered**, and **what is only laid over it**.

## Step by step

**1. The truth and the layer.** `answered` holds saved and failed pledges. `useOptimistic` lays the pledges on their way over it, and React takes that layer away by itself when the actions are over.

**2. Every pledge has a number.** Names can be the same, and the server answers in any order. The number is the key, it says which pledge an answer belongs to, and sorting by it gives the order of pledging.

**3. The trap with two at a time.** React ties actions that run at the same time together: the layer of the first stays until the second is over too. For that time a saved pledge would stand there twice, once saved and once being sent. So the layer gives way to an answer with the same number:

```tsx
list.some((one) => one.no === entry.no) ? list : [...list, entry]
```

For a failed pledge the answer is kept as well, so its row goes at once.

**4. Answers build on the newest list.** `setAnswered((list) => …)` gets the list as it is now. `[...answered, entry]` would use the list from the moment of sending, and forget what came in between.

**5. Look at the fields when it fails,** not when it was sent. The refs read what stands there now, so nobody's half-written name is lost.

## Another way

One reducer with a list where each row is `sending` or saved. No layer, no trap: it adds, marks or removes by number. With several pledges at once that is just as good.

## Common mistakes

- **Taking the row out by name.** Asha's first pledge goes with it.
- **Adding to the list when the answer comes.** The rows change places.
- **Always filling the fields back in.** The next neighbour's text is gone.

## The whole solution

[[code-tabs]]
