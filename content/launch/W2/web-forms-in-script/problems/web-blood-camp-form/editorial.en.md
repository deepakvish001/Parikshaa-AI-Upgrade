## The idea

Check **all** the fields every time, and let one function set each field completely: the message **and** the attribute, wrong **or** right. Then it does not matter what the page showed before.

## Step by step

**1. One rule for each field.** A rule gets the text and gives back a message. Empty text `""` means "this is right":

```js
weight: (value) => {
  if (value === "") return "Write your weight";
  return Number(value) >= 45 ? "" : "Weight must be 45 kg or more";
},
```

Test for empty first. `Number("")` is `0`, so without that line an empty field would get the message about 45 kg.

**2. Show or clear.** `check(id)` writes the message, even an empty one, and sets or removes `aria-invalid`. The page's CSS colours the border from that attribute, and a screen reader says "invalid". The message is read too, because `aria-describedby` in the HTML points to it.

**3. Collect the wrong ones.**

```js
const wrong = Object.keys(rules).filter((id) => !check(id));
```

`filter` calls `check` for all four, so every message is written. The rules stand in page order, so `wrong[0]` is the first wrong field. It gets the focus.

## Common mistakes

- **Stopping at the first.** An empty form shows one message, and the donor has to send it four times to hear everything.
- **`focus()` in a loop.** Each call takes the focus from the one before, so the cursor ends in the last wrong field.
- **Only adding messages.** The age is corrected to 40, but `Write your age` is still there in red.
- **No `trim()`.** Three spaces are not `""`, so the camp gets a donor without a name.

## The whole solution

[[code-tabs]]
