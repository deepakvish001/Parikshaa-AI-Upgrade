## The idea

The form has six choices, and the slip needs all of them. So they stand together in one object. Each field has a `name` that is also a key of that object. Then one handler can serve every field, because the event says which field it came from.

## Step by step

**1. Write the first values down once.** They fill the form at the start, and later they serve Start again.

```jsx
const start = { name: "", pilgrims: "2", room: "Fan room", arrival: "Morning", ground: false, blankets: false };
```

**2. One handler for all.**

```jsx
function change(event) {
  const { name, type, value, checked } = event.target;
  setForm({ ...form, [name]: type === "checkbox" ? checked : value });
}
```

`...form` copies all the choices, and `[name]` replaces one of them. The square brackets mean: use the text in `name` as the key.

**3. Give each field its state.** Text, number and select take `value`. A checkbox takes `checked`, which is true or false. A radio button has a fixed `value` and asks whether it is the chosen one:

```jsx
checked={form.arrival === "Morning"} onChange={change}
```

**4. Build the slip.** Start with the parts that are always there. Add the two others only when they are ticked. `join(", ")` puts the commas in the right places.

**5. Start again** is `setForm(start)`. Every field follows, because every field takes its state from there.

## Common mistakes

- **`value` of a checkbox.** It is `on`, ticked or not. The first tick seems to work, but the box can never be unticked.
- **`{ ...start, [name]: value }`.** This copies the first values, not the present ones. Each change throws the earlier ones away.
- **`defaultChecked` on the radio buttons.** It counts only for the first drawing. After Start again the slip says Morning and the form shows Evening.
- **`form.pilgrims === 1`.** A number field gives text too. `"1"` is not `1`, so the slip says `1 pilgrims`.

## The whole solution

[[code-tabs]]
