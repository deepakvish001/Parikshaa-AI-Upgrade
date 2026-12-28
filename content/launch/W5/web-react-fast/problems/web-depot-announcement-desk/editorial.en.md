## The idea

When a state changes, React draws the component that holds it, and then everything that component puts on the page. `Depot` held the words, so each letter drew `Depot`, the board and its 12 rows. The board does not care about the words. So let the words live in a component that does not hold the board.

## Step by step

**1. Ask who needs each value.**

- `lateOnly`: the checkbox, the rows and the line under them.
- `text` and `last`: the field, the letters left, the preview and the last line.

The two groups share nothing. That is the place to cut.

**2. Make a component for each group, with its state inside.**

```tsx
function Desk() {
  const [text, setText] = useState("");
  const [last, setLast] = useState("");
  …
}
```

`Board` gets `lateOnly` in the same way, and the filter goes with it.

**3. The parent only puts them side by side.**

```tsx
export default function Depot() {
  return <div className="depot"><Board /><Desk /></div>;
}
```

A letter now changes `Desk`. React draws `Desk` and what is inside it. `Depot` and `Board` are not touched, and nobody had to tell React to skip them.

## Another right way

You can keep all state in `Depot` and wrap the board: `const QuietBoard = memo(BusBoard)`. Then React skips it while its props are the same. But `filter` makes a new array each time, and a new array is a different prop even with the same buses in it. The list has to be remembered too: `useMemo(() => buses.filter(…), [lateOnly])`. It works, with two more things to keep right. Moving the state is simpler, so try that first.

## Common mistakes

- **`memo` with a list made anew.** It may look right while the filter is off and you pass `buses` itself. Turn the filter on, and each letter draws the late rows.
- **A board that never changes.** `useMemo(() => <BusBoard … />, [])` draws nothing while you type, and nothing when you use the filter.
- **Leaving `last` above.** Typing is quiet, but Read out changes the parent's state and draws all rows.
- **Updating the preview only when you leave the field.** Fewer draws, but the page does less than it did. Drawing the small part at each letter is fine.

## The whole solution

[[code-tabs]]
