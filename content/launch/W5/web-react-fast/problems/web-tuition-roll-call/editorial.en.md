## The idea

The totals need all marks, so the marks stay above the rows, and each tap runs `RollCall`. The rows must be able to say: nothing of mine is new, leave me. `memo` does that. It compares each prop with the last one, by `===`. So the real work is that a row which does not change gets the very same props.

## Step by step

**1. Wrap the row, once, outside the component.**

```tsx
const Row = memo(StudentRow);
```

**2. Look at each prop.** `student` comes from a fixed list and `mark` is a string: both are fine. Two are not. `lastFive(…)` builds a new array at every draw, and `giveMark` is a new function at every draw.

**3. Read the past once.** It does not change during a roll call, so it does not belong in the draw at all:

```tsx
const weeks = new Map(students.map((student) => [student.id, lastFive(student.roll)]));
```

**4. One function for ever.** `useCallback` with `[]` keeps the first function. That is right only if the function does not use `marks` from its first draw. So let React hand it the latest marks:

```tsx
const giveMark = useCallback((id: string, mark: Mark) => {
  setMarks((old) => { … });
}, []);
```

`useReducer` does the same: its `dispatch` never changes, and the reducer always gets the latest state.

## When it is not worth it

`shown` and the totals are worked out at each letter, for 24 names. That takes no time you could notice, so remembering them would only add code. Remember a value when a wrapped component gets it, or when it is really slow to make.

## Common mistakes

- **`useCallback(…, [marks])`.** After each tap the function is a new one, so all rows are drawn. The remark is quiet, and it looks solved.
- **`[]` and the old `marks` inside.** The function knows only the empty roll call. The second tap wipes out the first.
- **A fresh array or object as a prop.** One of them is enough to make `memo` useless.
- **`key={index}`.** While you search, row 1 becomes another student, so rows that could have stayed are drawn.

## The whole solution

[[code-tabs]]
