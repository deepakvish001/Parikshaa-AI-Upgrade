## The idea

A dash you type is only a letter. The browser does not know that five lines belong together. With a list tag it knows, and it does three jobs for you: it draws the dots or numbers, it moves long lines in neatly, and a screen reader (a program that reads the page aloud) can say "list, 5 items" before it starts.

## Which list?

Ask one question: **if I mix the lines, does the meaning change?**

- Cap first or torch first, the bag is the same. Use `<ul>`, an *unordered* list.
- You cannot sit in the bus before you reach the gate. Use `<ol>`, an *ordered* list.

Both hold the same kind of item, `<li>`:

```html
<ol>
  <li>Meet at the college gate</li>
  <li>Give your name to Farhan</li>
</ol>
```

There is no number in the code. Put a new `<li>` between these two, and Farhan becomes 3 without any typing.

## Common mistakes

- **The number stays in the text.** `<li>1. Meet at the college gate</li>` shows `1. 1. Meet at the college gate`. The browser draws one, you typed the other.
- **A dot list for steps.** The page looks fine, but the reader no longer sees that the order matters.
- **All lines in one `<li>`.** Then it is a list of one item. Every line needs its own `<li>` and `</li>`.
- **The heading inside the list.** Only `<li>` may stand directly inside `<ul>` or `<ol>`. The heading names the list, so it stays above it.
- **The old lines left below.** You copied them and forgot to delete them. Look at the page once more after your work.

## The whole solution

[[code-tabs]]
