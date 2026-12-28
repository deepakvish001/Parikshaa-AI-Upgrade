## The idea

There is one list to remember: `chosen`. The chips are a picture of it, the suggestions are everyone who is not in it, the limit is its length. Keep only this list, and nothing can fall out of step.

## Step by step

**1. Work out the suggestions, do not store them.**

```js
() => people.filter((name) => !chosen.includes(name))
```

`suggest` asks this at each key. A removed name comes back by itself, and in its old place, because `people` never changed.

**2. One function changes the list.** `setChosen(names)` stores the new list, draws the chips, sets `field.readOnly` and writes the note. Adding is `[...chosen, name]`, removing is a `filter`.

**3. Give the focus a new home.** The pressed button disappears together with its chip. Remember its place first:

```js
const near = chips.children[at] ?? chips.lastElementChild;
(near?.querySelector("button") ?? field).focus();
```

After the removal the next chip stands at the same place `at`. If nothing is there, the last chip is the one before. If there is no chip at all, the field takes the focus.

**4. Two presses of Backspace.** A person who holds Backspace to clear the text would run on into the chips. So the first press only marks:

```js
if (event.key !== "Backspace" || field.value !== "" || chosen.length === 0) return;
```

`keydown` comes before the letter is deleted. So the press that deletes the last letter still finds a text, and marks nothing.

**5. Take the mark back quietly.** `input` and `blur` call `setMarked(false)`, which changes a class and the note. It must not draw the chips again: a press on a cross first causes `blur`, and if the button is replaced at that moment, its click is lost.

## Common mistakes

- **`disabled` at the limit.** A disabled field gives up the focus and hears no keys, so Backspace is dead exactly when it is needed. A `readonly` field keeps both.
- **Taking names out of `people`.** On removal they are pushed back at the end, and the order is lost.
- **A cross without a name.** Four buttons that all say "button" do not tell whom they remove.
- **A mark that stays.** Someone types, clears the text, presses once more, and a helper is gone without a warning.

## The whole solution

[[code-tabs]]
