## The idea

Most pickers in a shop hold plain texts. It would be tiring to write `PickerOptions<string>` each time. A type can have a default, just as a parameter can:

```ts
export interface PickerOptions<T = string> {
```

`PickerOptions` alone now means texts, and `PickerOptions<BangleSet>` means sets. The default is used only when no type is named and none can be read from the values. In `createPicker(box, { items: sets, … })` TypeScript reads `T` from `items`, so nobody names it there.

## Step by step

**1. Give the missing options a value.**

```ts
const { items, text = String, isOff = () => false, onPick } = options;
```

`String` is itself a function from any value to a text, so it fits.

**2. Keep a list of the options that can be picked.** `free` holds only those. Arrow keys then add or take away 1 in this list, and a sold-out option is never met. `Math.max` and `Math.min` keep the place inside it.

**3. Move one tab stop.** Only one option has `tabindex="0"`, so Tab enters the list once and leaves it with the next press. Each move gives the `0` to the new option.

**4. Let the keys use the click.** `Enter` and `Space` call `free[at].click()`. The rule for picking is then written in one place, for mouse and keyboard.

## Common mistakes

- **Sold out only for the keyboard.** The arrows skip it, but a click still picks it.
- **Picking while moving.** Going down to the last set puts every set on the way on the slip.
- **The tab stop stays on the first option.** The focus moves, but after Tab and Shift+Tab the person is back at the top.
- **`<T = any>`.** It looks like the same default, but `word.price` on a text is then accepted.

## The whole solution

[[code-tabs]]
