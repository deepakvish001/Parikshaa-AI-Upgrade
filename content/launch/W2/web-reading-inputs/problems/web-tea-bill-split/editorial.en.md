## The idea

The two lines are not something the page has to remember. They can always be worked out again from the two fields. So do not try to change the answer a little with each key. Write **one function** that reads both fields and writes both lines, and call it whenever anything changes.

## Step by step

**1. Read a field safely.** `field.value` is always text. `Number("")` is `0`, and `Number("2.5")` is `2.5`, so a check is needed:

```js
function read(field) {
  const value = Number(field.value);
  return Number.isInteger(value) && value >= 1 ? value : null;
}
```

`null` means "not usable yet". Now `0`, `-8`, `2.5` and an empty field are all one case, not four.

**2. Leave early.** If either number is `null`, write the asking line, empty the second line and `return`. The rest of the function may then trust its numbers.

**3. Do the sum.** `Math.ceil` goes up to the next whole number, and stays where it is when there is nothing to round:

```js
const each = Math.ceil(total / people);
const left = each * people - total;
```

For 100 and 3: 33.33 becomes 34, and 34 × 3 − 100 = 2. The tip comes from the same numbers, so the two lines can never disagree.

**4. Call it on every key.**

```js
bill.addEventListener("input", update);
friends.addEventListener("input", update);
```

The `input` event comes after each change of the text: a key, a paste, the small arrows of the field.

## Common mistakes

- **The `change` event.** It waits until the person leaves the field, so the page looks broken while they type.
- **`Math.round`.** For 201 and 5 it gives 40. Five times 40 is 200, and the one who paid loses a rupee.
- **Forgetting the second line.** When a field is emptied, both lines must be reset. An old "₹2 goes to the tip jar" under a question is a bug people notice.
- **Checking only for empty.** Then 0 friends gives `₹Infinity`.

## The whole solution

[[code-tabs]]
