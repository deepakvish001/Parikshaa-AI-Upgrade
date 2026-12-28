## The idea

Each time the component runs, it gets its own copy of the state, and that copy never changes. `setLast` does not change the copy in your hand. It asks React to run the component again, with a new copy. A function made in one run keeps seeing the copy of that run, even 800 ms later.

## Step by step

**1. Name the new value before you set it.**

```jsx
const next = last + 1;
const text = `Token ${next} to ${place}`;
```

Now the click has its own token and its own text. Both are ordinary constants.

**2. Use that name everywhere in the click.**

```jsx
setLast(next);
setSlip(text);
```

The slip has a state of its own here. That is right, because it does not follow from the place chosen now. It remembers the place at the time of the click.

**3. Give the same text to the timer.**

```jsx
setTimeout(() => onCall(text), 800);
```

The function in the timer remembers `text`. A second click makes another `next` and another `text`, so the two timers do not mix.

## Common mistakes

- **Reading `last` after `setLast`.** In this click `last` is still 40, so the slip says 40.
- **Hoping that the wait helps.** After 800 ms the page shows 41, but the function in the timer was made in the old run. It still sees 40.
- **One timer for all clicks.** It looks tidy to stop the old timer before a new one starts. But with two quick clicks the boatman hears only token 42 and never hears 41.
- **Writing the slip from the choice on the page.** Then a slip that was given for Fort changes when the next person picks Market.

## The whole solution

[[code-tabs]]
