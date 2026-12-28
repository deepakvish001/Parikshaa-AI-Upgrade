A bangle shop shows two lists: colours, which are plain texts, and sets, which are objects. One picker serves both. **Write `PickerOptions` and `createPicker(box, options)` in `picker.ts`.** The other files are fixed; `box` is a list with `role="listbox"`.

**The options**

- `items`: a readonly list
- `text(item)`: what to show. If left out, the item itself as text
- `isOff(item)`: whether it is sold out. If left out, nothing is
- `onPick(item)`: called with the picked item

`PickerOptions` **with no type named** means a picker of texts; `PickerOptions<BangleSet>` is one of sets. `rules.ts` holds lines that must be refused, each under `@ts-expect-error`; if your types let one through, that comment is itself an error, and Submit fails. Do not use `any` or `as` in `picker.ts`.

**The page**

- Each item is a `role="option"` in `box`, with `aria-selected` `"true"` or `"false"`. A sold-out one has `aria-disabled="true"` and can never be picked.
- One option has `tabindex="0"`: the first that is not sold out, later the one last moved to or picked. No other has it.
- `ArrowDown`, `ArrowUp`, `Home` and `End` move the focus, past sold-out ones. At the ends it stays. Moving picks nothing.
- `Enter`, `Space` or a click picks. Picking the picked one again does not call `onPick`.

**Example.** `End` in the sets goes to `Oxidised, ₹150`, since Silk thread is sold out. `Enter` writes `Set: Oxidised, ₹150, 5 left`.
