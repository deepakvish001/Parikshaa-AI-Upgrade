## The idea

Three things depend on the text: the words of the line, its colour and the button. So write one function, `update`, that reads the text and sets all three. Then make sure it runs after **every** way the text can change. There are two ways here: the clerk types, or your own script puts a ready notice in the box.

## Step by step

**1. Count against the limit.** A text knows its own length. One subtraction then answers both questions:

```js
const over = text.length - LIMIT;
left.textContent = over > 0 ? `${over} too many` : `${-over} left`;
```

With 163 characters `over` is 3. With 148 it is −12, and `-over` turns that into 12. With 160 it is 0, which still fits.

**2. Set the colour and the button from the same number.**

```js
left.classList.toggle("over", over > 0);
send.disabled = over > 0 || text.trim() === "";
```

`trim()` is used only for the question "is there anything to send?". The count uses the whole text, because spaces take room in an SMS too.

**3. Run it while typing.** `notice.addEventListener("input", update)`. A `textarea` has a `value` and an `input` event, just like a one-line field.

**4. Run it after a ready notice.** The `input` event tells you what a **person** did. When a script writes to `value`, no event comes. So we call the function ourselves:

```js
notice.value = template.dataset.text;
update();
```

## Common mistakes

- **Waiting for an event that never comes.** The ready notice stands in the box, but the line still says `160 left` and Send stays grey, until the first key.
- **Cutting the text at the limit.** The end of a pasted notice disappears without a word. Showing `3 too many` lets the clerk choose what to leave out.
- **Refusing the full SMS.** `over >= 0` also locks the button at exactly 160. Always try the limit itself.
- **Checking only for an empty text.** Three spaces are not empty, so 240 homes get a blank SMS.

## The whole solution

[[code-tabs]]
