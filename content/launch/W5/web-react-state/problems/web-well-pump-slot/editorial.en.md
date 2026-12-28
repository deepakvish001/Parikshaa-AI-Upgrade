## The idea

A state lives exactly as long as the component that holds it. When the component leaves the page, its state is gone. So the question for each field is: which component stays as long as this value should live?

And React knows the states of a component only by their order. Every render must call the same hooks, in the same order.

## Step by step

**1. All hooks before the first `return`.**

```jsx
const [name, setName] = useState("");
const [hours, setHours] = useState(1);
const [crop, setCrop] = useState("");
const [showDetails, setShowDetails] = useState(false);

if (!isOpen) {
  return <p className="closed">The pump is closed</p>;
}
```

In the starter a closed pump called no hook and an open one called three. React stops there with an error. Now `PumpSlot` always calls four, and it stays on the page while the pump is closed, so these values stay too.

**2. The crop moves up.** `FieldDetails` gets it as a prop, with a function to change it:

```jsx
{showDetails && <FieldDetails crop={crop} onCrop={setCrop} />}
```

**3. The reading stays below.** Its `useState` is in `FieldDetails`. Folding the part or closing the pump takes that component away, and the reading with it. Nobody has to empty it.

## Common mistakes

- **A form component that holds everything.** The error is gone, but the form leaves with the pump and forgets the name.
- **Hiding with `hidden`.** The part is still there, and so is the old reading.
- **Emptying the reading in the button.** Closing the pump does not use that button, so the old reading is back.
- **Making `FieldDetails` inside `PumpSlot`.** Each render makes a new component. After one key the field is a new one, and the focus is lost.

## The whole solution

[[code-tabs]]
