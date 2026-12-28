## The idea

Somebody must decide which tab is open. In the help it is `Tabs`, in the form it is the page. If both hold an answer, the two can differ. So work out **one** value, `open`, and let everything on the screen follow from it.

## Step by step

**1. One line says who decides.**

```tsx
const [own, setOwn] = useState(defaultValue);
const open = value === undefined ? own : value;
```

With a `value`, our own state is never shown. A click cannot open a tab that the page did not choose.

**2. A click asks.** `ask` always tells the page:

```tsx
flushSync(() => {
  setOwn(key);
  onChange?.(key);
});
```

The page then sets a new `value`, or it does not.

**3. Focus after the answer.** We cannot know the answer before React has drawn it. `flushSync` draws at once. After it, the tab with `aria-selected="true"` is the right place for the focus, whether the page agreed or not. We do this only in `ask`, never in an effect on `value`. So `Next step` keeps its own focus.

**4. Ids of its own.** The help and the form both have a key `route`. `useId` gives each `Tabs` its own beginning for its ids, so a panel finds the name of its own tab.

**5. Hide, do not remove.** The fields for the stations keep their text in the page itself. A removed panel takes the text with it. A panel with `hidden` keeps it.

## Common mistakes

- **`useState(value)`.** The state takes the first value only. `Next step` changes `value` and nothing moves, and a refused tab opens all the same.
- **Focus on the tab that was asked for.** If the page refuses, the focus stands on a closed tab.
- **`onChange` only together with `value`.** The help changes, but the line below it still names the old part.
- **Ids from the key alone.** The form's panel is then named by a tab of the help.

## The whole solution

[[code-tabs]]
