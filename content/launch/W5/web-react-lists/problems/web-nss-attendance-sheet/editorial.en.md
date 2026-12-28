## The idea

"Who is present" is one fact, and four places need it: the ticks, the words in the rows, the line and the buttons. Give it one owner, the component above them all. The rows are told what to show, and everything else is worked out.

## Step by step

**1. The sheet remembers who is here.** A list of ids is enough:

```jsx
const [present, setPresent] = useState([]);
```

Clear is then `setPresent([])`, and Mark all present sets the ids of all volunteers. What was there before does not matter.

**2. The row is given its value.**

```jsx
<VolunteerRow key={volunteer.id} volunteer={volunteer}
  here={present.includes(volunteer.id)} onToggle={() => toggle(volunteer.id)} />
```

The row has no state now. Its checkbox shows `here` and calls `onToggle`. So a button far away from the row can change it too.

**3. Count, do not keep a count.** `present.length` is right at every draw, because it is read from the ticks themselves.

## Common mistakes

- **`useState(here)` in the row.** The first value is copied, and later ones are ignored. The line says all are present while the rows stay empty.
- **The number as a second state.** Now two owners must agree. Tick two, press Mark all present, and 2 + 8 makes 10.
- **`setPresent([...present, id])` in a loop.** `present` is the same old list in every round, so the last call wins and one row is ticked.
- **Turning every row round.** Those who were already here become absent.

## The whole solution

[[code-tabs]]
