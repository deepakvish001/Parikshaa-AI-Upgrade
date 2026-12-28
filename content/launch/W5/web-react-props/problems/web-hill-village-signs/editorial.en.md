## The idea

A component is a function, and props are what it is given. The parent writes them like attributes. React collects them into one object and calls your function with it. For the first stone that object is `{ name: "Kothgaon", height: 1240, distance: 8 }`.

So one component is enough for every village. The shape of the stone stands in the component, and the data comes from outside.

## Step by step

**1. Take the object.** Give the function one parameter:

```jsx
export default function VillageSign(props) {
```

**2. Put each value where the typed one stood.** Braces switch from text to JavaScript:

```jsx
<h2 className="name">{props.name}</h2>
<p className="distance">{props.distance} km</p>
```

The ` km` outside the braces stays ordinary text.

**3. Work out the feet.** Braces take any expression, not only a name:

```jsx
<p className="feet">{Math.round(props.height * 3.28)} ft</p>
```

`height={1240}` was written in braces, so it is a number and you can multiply it. 1240 times 3.28 is 4067.2, and rounded that is 4067.

When you press **Other road**, the parent draws the signs with other props. Your function simply runs again with the new object.

## Common mistakes

- **No braces.** `<h2>props.name</h2>` is plain text, so every stone says "props.name".
- **One value left typed in.** With `4067 ft` still there, the first stone looks right and the others are wrong. Always look at the second one.
- **`Math.floor` for `Math.round`.** It always goes down. 970 metres are 3181.6 feet: the nearest whole number is 3182, not 3181. On the first road you cannot see the difference, on the other road you can.
- **Rounding too early.** `Math.round(props.height) * 3.28` rounds the metres, which are whole already. The feet stay 4067.2.

## The whole solution

[[code-tabs]]
