## The idea

A part that opens has one fact: open or closed. The page shows it in three places: the part itself, `aria-expanded`, and the words of the button. So ask **once** what the new state is, and set everything from that one answer. After that comes the question a user really feels: where am I now? Someone who opens a card wants to write, so the focus goes into the field.

## Step by step

**1. Give each box its own three things.**

```js
for (const box of boxes) {
  const button = box.querySelector(".toggle");
  const card = box.querySelector(".card");
  const text = box.querySelector(".text");
```

`box.querySelector` searches inside this box only. Each turn of the loop makes new constants, so the boxes cannot mix.

**2. Find the new state, then show it.**

```js
const open = card.hidden;
card.hidden = !open;
button.setAttribute("aria-expanded", String(open));
```

If the card is hidden now, this click opens it. So `card.hidden`, read **before** we change it, is the new state. A screen reader reads `aria-expanded` aloud as "expanded" or "collapsed".

**3. Open first, focus second.**

```js
button.textContent = "Close";
text.focus();
```

A field in a hidden part cannot take the focus. The browser gives no error; it just does nothing. That is why this line comes after `card.hidden = !open`.

**4. On closing, look at the text.**

```js
button.textContent = text.value.trim() === "" ? "Write a card" : "Change the card";
```

`trim()` takes the spaces off both ends, so a field with only spaces counts as empty. The text itself needs no saving: `hidden` only takes the field out of sight, and its value stays.

A closing click leaves the focus on the button, where the user is already. Nothing to do there.

## Common mistakes

- **Calling `focus()` before the part is open.** Nothing happens, and nothing tells you why.
- **`document.querySelector(".text")`.** It always finds Nani's field. The first box works, and the second one sends you to the wrong card. Always test the second one.
- **Forgetting `aria-expanded`.** On the screen all looks fine, but a listener is told "collapsed" for ever.
- **Asking only `text.value === ""`.** One space, and the button promises a card that is blank.

## The whole solution

[[code-tabs]]
