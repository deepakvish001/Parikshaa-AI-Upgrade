**In `index.html`, turn the ten `<p>` lines into one `<dl>`, in the same order.** HTML has a list made for words and their meanings:

- `<dl>` is the whole list.
- `<dt>` is a word (the *term*).
- `<dd>` is its meaning (the *description*), right after its word.

A word may have two meanings, and two words may share one:

```html
<dl>
  <dt>Chai</dt>
  <dd>Tea boiled with milk.</dd>
  <dd>Also the break in which we drink it.</dd>

  <dt>Brinjal</dt>
  <dt>Baingan</dt>
  <dd>A purple vegetable.</dd>
</dl>
```

| Words | Meanings |
|---|---|
| `Rasam` | its two lines, each in a `<dd>` of its own |
| `Puchka` and `Golgappa` | two names of one snack: two `<dt>`, then **one** `<dd>` |
| `Undhiyu` | one line |
| `Gushtaba` | one line |

Rules:

- All texts stay.
- Directly inside `<dl>` put only `<dt>` and `<dd>`. (A `<div>` round one word and its meaning is allowed but not needed.)
- The old `<p>` lines are gone. The heading `On your plate` stays above the list.

Example: after `Undhiyu` in a `<dt>` comes its line about the vegetables of Gujarat in a `<dd>`.
