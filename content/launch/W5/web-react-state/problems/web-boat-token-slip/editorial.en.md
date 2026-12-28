## The idea

Each time the component runs, it gets its own copy of the state, and that copy never changes. `setLast` does not change the copy in your hand. It asks React to run the component again, with a new copy. A function made in one run keeps seeing the copy of that run, even when it is called much later.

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

**3. Give the same text to the runner.**

```jsx
sendRunner(() => onCall(text));
```

The function you hand over remembers `text`. A second click makes another `next` and another `text`, so the two runners do not mix.

## Common mistakes

- **Reading `last` after `setLast`.** In this click `last` is still 40, so the slip says 40.
- **Hoping that the wait helps.** When the runner arrives, the page shows 41, but his function was made in the old run. It still sees 40.
- **One text for all clicks.** A `let text` outside the component holds only the newest slip. With two runners on the way, both bring token 42, and the boatman never hears of 41.
- **Writing the slip from the choice on the page.** Then a slip that was given for Fort changes when the next person picks Market.

## The whole solution

[[code-tabs]]
