## The idea

Some clicks must be refused. The clean way is to **work out first, change later**. Find what the bag would weigh after this click. Only if that is allowed, change the total, the button and the lines. A refused click then has nothing to undo.

## Step by step

**1. Remember one number.** `let total = 0` stands outside the listeners, because all seven buttons share one bag.

**2. Make the weight a number.** Everything in `dataset` is text:

```js
const grams = Number(thing.dataset.grams);
```

**3. Work out the weight after the click.** A thing in the bag comes out, any other goes in:

```js
const inBag = thing.getAttribute("aria-pressed") === "true";
const after = inBag ? total - grams : total + grams;
```

`total` is still the old one. `after` is only a plan.

**4. Refuse, or do it.** Is the plan over the limit? Write the message and leave with `return`:

```js
if (after > LIMIT) {
  message.textContent = `Too heavy: that makes ${after} g`;
  return;
}
```

Everything below this line runs only for a click that is allowed: `total = after`, the button, the weight, and an empty message. Taking out makes the bag lighter, so it never lands in the `if`.

**Example.** The bag weighs 3750. For the lunch box `after` is 4350: refused, and `total` is still 3750. For the geometry box `after` is 4000. That is not **more** than 4000, so it goes in.

## Common mistakes

- **Adding text.** Without `Number`, `0 + "900"` gives `"0900"`, two texts one after the other.
- **Changing first, testing later.** After `total += grams` a refused lunch box is still counted, though it is not in the bag. From then on every number is wrong.
- **`>=` in place of `>`.** "At most 4000" allows 4000 itself.
- **The message stays.** If a good click does not empty it, "Too heavy" stands under a bag that is fine.

## The whole solution

[[code-tabs]]
