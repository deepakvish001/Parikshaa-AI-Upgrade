## The idea

The picker and the card stand side by side. Neither can look into the other, so a choice kept in the picker is unknown to the card. Put it in the nearest component above both, `Booking`. From there the value goes down to each of them, and each sends a change up.

## Step by step

**1. One state, in the parent.**

```jsx
const [vehicle, setVehicle] = useState(vehicles[0]);
```

**2. The value down, the change up.** Both parts get the vehicle and the same function:

```jsx
<VehiclePicker chosen={vehicle} onChoose={setVehicle} />
<FareCard vehicle={vehicle} onChoose={setVehicle} />
```

The picker now has no state at all. A button calls `onChoose(vehicle)`, the parent draws again, and both parts show the new choice in the same moment.

**3. Work out the rest.** The next size is `vehicles[vehicles.indexOf(vehicle) + 1]`. After the last one that is `undefined`, and the button is disabled. The fare is a sum in the page, not a state.

**4. Leave the distance in the card.** Nobody else needs it. Only state that two parts share has to move up.

## Common mistakes

- **`useState(vehicle)` in the card.** `useState` looks at its value only at the first draw. The card stays at the first vehicle.
- **A choice in the picker as well as in the parent.** It looks right until One size bigger changes one and not the other.
- **`key={vehicle.id}` on the card.** The card does show the new vehicle, but it is a new card, and your 25 km are gone.
- **The fare as a state.** Then every change has to remember to set it.

## The whole solution

[[code-tabs]]
