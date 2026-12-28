## The idea

`document.createElement` looks at the tag name you give and answers with the exact type: `"a"` gives an `HTMLAnchorElement`, `"img"` an `HTMLImageElement`, `"button"` an `HTMLButtonElement`. Each type has its own properties. So a property on the wrong element is an error in the editor, not a dead button on the page.

## Step by step

**1. Read the first error.** `Property 'href' does not exist on type 'HTMLButtonElement'`. In plain JavaScript that line runs, sets something nobody reads, and the button leads nowhere. A thing with an address is a link:

```ts
const name = document.createElement("a");
name.href = stall.place;
```

**2. Read the second.** `textContent` takes a text, and `stall.left` is a number. The page needs a sentence anyway, and it has three forms: none, one, many. A small function, `seatText`, holds the three.

**3. Fill in what no error asks for.** The types do not know that a picture needs an `alt`. That is still yours to do, as is the button with its text and its click.

**4. Use the property for on and off.** `button.disabled` is a `boolean`, so the comparison goes straight in: `stall.left === 0`.

**5. Text goes in as text.** With `textContent` the name `<Code> & Play` shows every sign.

## Common mistakes

- **`innerHTML` for the name.** The browser reads `<Code>` as a tag and only ` & Play` is left. With a name typed by a stranger it could even run a script.
- **`setAttribute("disabled", "false")`.** The attribute is there, whatever its word, and so every button is off.
- **A button that jumps by script.** No address, no "open in a new tab", and a screen reader calls it a button.
- **A helper that takes `any` as properties.** It is short, and `hreff` builds.

## The whole solution

[[code-tabs]]
