## The idea

Undo is easy when an old pattern stays as it was: keep each pattern, and show the last one again. In the starter no pattern stays. `dots[row][place] = colour` writes into the one floor that exists, so every entry of `past` is that same floor. Even `startPattern` is.

## Step by step

**1. Say what the state is.** The floor of now, and the floors before it:

```tsx
{ dots: Dots; past: Dots[] }
```

The number of steps and whether Undo is disabled follow from `past.length`.

**2. One function makes the next state.** The three things that can happen are `painted`, `startedAgain` and `undone`. Each changes `dots` and `past` together, so a reducer fits well. Its first rule: **it changes nothing it is given.**

**3. New rows where something changes.** Two rows get a colour, the dot's own and the twin's. Both are made new with `map`. The other rows can be shared, because nobody writes into them.

**4. No change, no step.** When the dot has the colour already, the reducer returns the very same state. `isStart` looks at the colours, dot by dot: a floor painted back by hand is the start pattern too. React then sees that nothing is new.

## The same with `useState`

It works as well: one `useState` for `{ dots, past }`, and the same copies. The reducer only gathers the rules in one place. Copying is what repairs the page.

## Common mistakes

- **`[...dots]` alone.** The list of rows is new, the rows inside are the old ones.
- **Only one row copied.** The dot goes back with Undo, its twin stays coloured. In the middle row, where a dot is its own twin, you do not notice.
- **`setPast([])` in Start pattern.** One wrong press, and the whole work is gone.

## The whole solution

[[code-tabs]]
