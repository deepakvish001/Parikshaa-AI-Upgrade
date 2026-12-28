## The idea

Two jobs live in this component. **Being on the line** goes on for minutes and depends on the tower and the shift. **Taking a call** happens in a moment and needs the name and the tick of that moment. An effect starts again when anything in its list changes. So only what the first job depends on may stand there.

## Step by step

**1. Join and hang up.** `connect` returns the function that hangs up, and an effect may return its clean-up. They fit together:

```tsx
useEffect(() => {
  if (!onShift) return;
  return connect(tower, (words) => onCall(tower, words));
}, [tower, onShift]);
```

When the tower changes, React first runs the old clean-up and then joins the new line.

**2. Take the call.** `useEffectEvent` makes a function that an effect can call and that always sees the values of the last draw:

```tsx
const onCall = useEffectEvent((tower: number, words: string) => {
  setLog((lines) => [...lines, { id: lines.length, text: `Tower ${tower}: ${words}. Taken by ${operator}` }]);
  if (sound) beep();
});
```

It does not go in the dependency list, because it is not a reason to connect again. Call it only from effects or from what they start.

**3. Keep the text, not the parts.** The operator is written into the line when the call comes. From then on the line is history.

A ref that an effect fills with the newest name and tick after each draw does the same. That is how it was done before this hook.

## Common mistakes

- **Name and tick in the list.** The words are right, but the mast says `joined 6 times` after a name of five letters. On a real radio, a call in one of those gaps is lost.
- **Name and tick left out, and read directly.** The callback keeps the values from the moment it joined. Bilal is on duty, and the log says Asha.
- **No clean-up.** The old tower stays open and goes on writing in the log. After there and back, each call stands there twice.
- **The name added while drawing.** All old lines suddenly belong to the new operator.

## The whole solution

[[code-tabs]]
