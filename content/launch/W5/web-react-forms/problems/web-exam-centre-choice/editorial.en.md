## The idea

The student makes three choices, so three things are in the state. The lists of centres and shifts are not choices. They follow from the city and the centre, and are worked out each time the component runs. What is left is one question: when a choice changes, which later choices are still possible? The handler answers it, at the moment of the change.

## Step by step

**1. One object for the three choices.** Empty text means "not chosen yet".

```jsx
const [choice, setChoice] = useState({ city: "", centreId: "", shift: "" });
```

The centre is held by its id. Its name would not do, as two cities have a `Model Inter College`.

**2. Work the lists out.**

```jsx
const inCity = centres.filter((one) => one.city === city);
const centre = centres.find((one) => one.id === choice.centreId);
const shifts = centre ? centre.shifts : [];
```

**3. A new city clears all that hangs on it.** This is one call, so there is no moment with a Kanpur centre under Lucknow.

```jsx
setChoice({ city: event.target.value, centreId: "", shift: "" });
```

**4. A new centre looks at the shift.**

```jsx
const keep = next !== undefined && next.shifts.includes(shift);
setChoice({ city, centreId: event.target.value, shift: keep ? shift : "" });
```

`next` is missing when the student goes back to `Choose a centre`. Then the shift goes too.

**5. Disabled is a constant as well:** `disabled={!city}` and `disabled={!centre}`.

## Common mistakes

- **Only the centre is cleared.** The old shift waits in the state. Shift is disabled, so nobody sees it. Then the student chooses a centre in the new city, and a shift stands there that nobody chose.
- **The shift is never checked.** The list shows `Choose a shift`, because its value is not among the options. The line below still says Evening. Two parts of the page disagree.
- **An effect that clears the shift later.** The page is first drawn with the impossible pair, then again without it. The handler knows enough to do it at once.
- **Finding the centre by its name.** In Kanpur you get the shifts of Lucknow.

## The whole solution

[[code-tabs]]
