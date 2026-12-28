## The idea

Two fields, but only one of them is the truth: the one a person typed in last. The other is worked out from it. So the page needs to remember one thing, **which field was typed in**, and one function that fills the other.

## Step by step

**1. Remember the field.** A variable can hold an element, not only a number or a text:

```js
let typed = rupees;
field.addEventListener("input", () => {
  typed = field;
  update();
});
```

**2. Work out the other one.** `update` finds out which field is the other, reads the number and the price, and divides or multiplies:

```js
const result = typed === rupees ? amount / perLitre : amount * perLitre;
other.value = result.toFixed(2);
```

`toFixed(2)` rounds and gives a text with exactly two digits after the dot, so 925 becomes `925.00`.

**3. Stop when there is no number.** `Number("")` is 0, and `Number("abc")` is `NaN`, "not a number". Every comparison with `NaN` is false, so `!(amount > 0)` catches both, and negative numbers too.

**4. A new fuel.** The select calls the same `update`. It asks nothing new: `typed` still says which number has to stay.

Do the two fields call each other for ever? No. The `input` event comes when a **person** changes a field. When the script sets `value`, there is no event.

## Common mistakes

- **Always keeping the rupees.** It looks right until someone asks for 10 litres and then changes the fuel. They still want 10 litres.
- **Asking which field has the focus.** Someone may step into a field and leave it without typing. That is not a new order.
- **Tidying up the typed field.** After the first `5` it would say `5.00`, and the next key lands behind that.
- **No test for empty.** The other field says `0.00` or `NaN`.

## The whole solution

[[code-tabs]]
