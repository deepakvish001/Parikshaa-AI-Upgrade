## The idea

After it has changed the page, React runs your effects in two rounds. **Layout effects** run first, before the browser paints. The **other effects** run after them. The log mixes lines of both rounds, so each line needs the right round, the right component and the right list.

## Step by step

**1. Read the opening.** The curtain is the stage's, and the stage is the outer part. Within one round the child goes before its parent. `Curtain opens` still stands before `Asha takes the mic`, so the two must be in different rounds: mark and curtain in the first, mic and volume in the second.

**2. A pair of lines is one effect.** What undoes a line belongs in the cleanup of the effect that wrote it:

```tsx
useLayoutEffect(() => {
  say(`${name} stands on the mark`);
  return () => say(`${name} leaves the mark`);
}, [name]);
```

The cleanup still knows the old name. When the name changes, each round first does its cleanups, then its effects. That gives the four lines of a change.

**3. Name what the line depends on.** The mark and the mic depend on `name`, the volume line on `volume`, the curtain on nothing. The hall may send Asha in a new object, so `[singer]` would be wrong.

**4. Closing.** When a whole part is taken away, the parent's cleanup comes before the child's. So the curtain closes first, without any work from you.

## Common mistakes

- **`useEffect` for everything.** The child's mic then comes before the parent's curtain.
- **An empty list for the singer.** Bikram stands on the page, but the log never hears of him.
- **Volume inside a part with `key={name}`.** The part starts anew, and the volume is told again.
- **`[singer]` in the list.** Asha hands the mic to herself.
- **`say` while drawing.** A clap draws the stage too, and React may draw without showing the result.

## In the interview

Take five minutes for a small table on paper: line, component, round, list. Then the code is short. Do the opening first, the change next, and closing last, since it mostly follows. The interviewer wants to hear why the curtain is early, not only that it works.

## The whole solution

[[code-tabs]]
