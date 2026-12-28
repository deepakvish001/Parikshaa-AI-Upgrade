## The idea

Label, sign and class all hang on one thing, the kind. That is a table, and in JavaScript a small table is an object. The component looks up one row and draws it. A new kind is then one new line in the table, and the JSX stays as it is.

## Step by step

**1. Write the table outside the component.** It never changes, so it needs no props:

```jsx
const looks = {
  cut: { label: "Power cut", icon: "✕", name: "cut" },
  repair: { label: "Repair work", icon: "…", name: "repair" },
  back: { label: "Power is back", icon: "✓", name: "back" },
};
const plain = { label: "Notice", icon: "i", name: "plain" };
```

**2. Look up the row.** Square brackets read the key whose name is in `kind`:

```jsx
const look = looks[kind] ?? plain;
```

For `"camp"` there is no row, so `looks[kind]` is `undefined`, and `??` puts `plain` in its place. From here on, `look` is always a whole row.

**3. Put the class together.**

```jsx
<article className={`notice ${look.name}${urgent ? " urgent" : ""}`}>
```

The part for `urgent` always gives a text: the word with a space before it, or an empty text.

## Common mistakes

- **`${urgent && "urgent"}` in a class.** Between two tags React draws nothing for `false`. Inside a text there is no React: JavaScript writes the word, and the class list is `notice repair false`.
- **`urgent ? "urgent" : look.name`.** The urgent notice loses the look of its kind. The two classes answer two questions, so both have to be there.
- **No row for an unknown kind.** `looks["camp"]` is `undefined`, and `undefined.label` is an error. One strange notice takes the whole board away.
- **`notice ${kind}` as a short cut.** It is right for three kinds. The fourth gets the class `camp`, for which there are no colours, and not `plain`.

## The whole solution

[[code-tabs]]
