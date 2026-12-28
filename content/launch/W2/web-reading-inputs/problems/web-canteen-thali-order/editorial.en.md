## The idea

The form already remembers what is chosen: the browser does that for every radio button and checkbox. So keep no list of your own. After each change, ask the form "what is chosen now?" and write the line and the total from the answer.

## Step by step

**1. Ask for the chosen inputs.** In a selector, `:checked` means "chosen at this moment". It works for radio buttons and checkboxes alike:

```js
const chosen = [...form.querySelectorAll("input:checked")];
```

`querySelectorAll` walks through the page from top to bottom. So the thali comes first and the extras follow in the order of the page, whatever was clicked first.

**2. Add the prices.** What comes out of `dataset` is always text, so make a number of it:

```js
let sum = 0;
for (const input of chosen) sum += Number(input.dataset.price);
```

**3. Write the two texts.** `map` takes the names and `join(" + ")` puts the plus only **between** them. With one thali and no extras there is no plus at all.

**4. Listen for `change`.** For a text field we took `input`, because `change` came too late. Radio buttons and checkboxes have nothing half typed, and `change` comes at the moment one is chosen or taken off, by mouse or by keyboard.

**5. Call `update()` once yourself.** Nobody has chosen anything yet when the page opens, so no event comes. The last line of the script fills in the first answer.

## Common mistakes

- **Waiting for the first change.** The page opens with a paneer thali on the plate and no price beside it.
- **`input[checked]` in place of `input:checked`.** The attribute `checked` is only what the HTML said at the start. It does not move when somebody clicks, so the order never changes.
- **Adding texts.** `"95" + "5"` is `"955"`. An expensive lunch.
- **Your own list of extras.** Names pushed into a list stand in the order of the clicks. Someone who ticks Gulab jamun before Curd gets another line than the statement asks for.

## The whole solution

[[code-tabs]]
