## The idea

The line knows everything about a driver. The panel needs only one thing more: which driver is open. So keep just the id. The driver for the panel is looked up in the line each time the component runs, and it is always the newest one.

## Step by step

**1. Two states: the line, and one id.**

```jsx
const [line, setLine] = useState(drivers);
const [openId, setOpenId] = useState(null);
```

**2. Look the open driver up.**

```jsx
const open = line.find((driver) => driver.id === openId);
```

Nobody open, or a driver who has left: `find` gives `undefined`, and the panel says `Choose a driver`. So Leaves the stand only has to take the driver out of the line. The panel closes by itself.

**3. A trip makes a new driver at the end of a new line.**

```jsx
const others = line.filter((other) => other.id !== driver.id);
setLine([...others, { ...driver, trips: driver.trips + 1 }]);
```

The id is the same as before, so the panel finds the driver at the new place.

**4. Duty changes one driver and no place.** `map` gives a new line. Only the driver with the right id is replaced by a changed copy.

**5. New day** is `setLine(drivers)`. This works because nobody ever wrote into `drivers`.

## Common mistakes

- **The whole driver in a second state.** After Trip done the line holds a new driver, but the panel still holds the old one. It says `2 trips` while the line says `3 trips`.
- **Repairing that by hand.** If Trip done also sets the open driver, a trip of Raju Yadav opens him in the panel, though you were looking at Salim Khan.
- **The place in the line as the choice.** The driver goes to the end, someone else moves up to that place, and the panel shows them.
- **`driver.trips += 1`.** The page looks right all day. But this driver is the very one from `drivers.js`, so New day starts with yesterday's trips.

## The whole solution

[[code-tabs]]
