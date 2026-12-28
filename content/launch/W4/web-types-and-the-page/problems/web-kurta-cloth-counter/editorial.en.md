## The idea

Two facts about a field on the page. Only some elements have a `value`, so TypeScript wants to know that this one is an input. And the `value` of an input is always text, whatever is typed in it (with `type="number"` too): `"2" + "3"` is `"23"`.

## Step by step

**1. Say which element you look for.** `document.querySelector("#kurta")` can promise only an `Element`, and a plain `Element` has no `value`. Name the kind in the search:

```ts
const kurta = document.querySelector<HTMLInputElement>("#kurta");
```

The result is `HTMLInputElement | null`. The `if` in the file already takes care of `null`.

**2. Read the next error.** Now that `value` is known, TypeScript sees more: `Argument of type 'string' is not assignable to parameter of type 'number'`. That is the 23 metres on the page. `billText` adds its two numbers with `+`, and `+` between texts puts them side by side.

**3. Look at the text before you turn it into a number.** `Number("")` is `0`, and from then on nobody can tell an empty field from a real `0`. So the test for empty comes first, on the text itself:

```ts
if (kurta.value === "" || salwar.value === "") {
  result.textContent = "Write both lengths.";
  return;
}
```

**4. Then turn both into numbers.** `Number("0.5")` is `0.5`, and the bill is right.

## Common mistakes

- **`Number` with no test.** The errors are gone, and an empty salwar is billed as 0 metres.
- **A test on the number.** `first && second` is false for `0` as well, and the customer who wants only a kurta gets a message.
- **`parseInt`.** It stops at the point: `2.5` and `0.5` make 2 metres.
- **`as HTMLInputElement`.** The page looks right, but that word is believed, not checked. It is the habit that later hides a real mistake.

## The whole solution

[[code-tabs]]
