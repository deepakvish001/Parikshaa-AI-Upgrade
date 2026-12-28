## The idea

A hook shares its code, never its state. `useState` keeps its value for the component that is running, so each call of `useBag` makes a new bag. The bar, the shelf and the slip had three bags, and only the shelf's bag was ever filled.

So count the bags in the story first. There is one. Then the hook is called once, in the nearest component that stands above everybody who needs it. Here that is `Counter`.

## Step by step

**1. Call the hook in the parent.**

```jsx
const { bag, count, total, putIn, takeOut, empty } = useBag();
```

**2. Hand down what each part needs, values and functions.**

```jsx
<BagBadge count={count} onEmpty={empty} />
<Shelf bag={bag} onPutIn={putIn} />
<PaySlip bag={bag} total={total} onTakeOut={takeOut} />
```

**3. Take `useBag` out of the three parts.** They read their props and keep nothing. A click calls a function of the parent, the parent's state changes, and all three are drawn again with the same bag.

The hook itself did not change at all. It was right, it was only called in the wrong place.

With many levels in between, a context or a small store outside React does the same job. Both follow the same rule: one bag, and everybody reads that one.

## Common mistakes

- **One part is forgotten.** If the slip still calls `useBag`, it stays at `To pay: ₹0` while the other two are right.
- **The value comes from the parent, the function from an own call.** The bar shows the right number, but its **Empty the bag** empties a bag that nobody sees. **Take one out** can go wrong in the same way. A function belongs to the state it was made with.
- **Copy the bag upwards with an effect.** Then there are two bags that agree only until someone changes the copy: after **Empty the bag** the bar is at none and the shelf still has `0 left`. No effect is needed here, because nothing outside React takes part.

## The whole solution

[[code-tabs]]
