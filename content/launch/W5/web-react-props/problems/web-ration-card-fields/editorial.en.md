## The idea

An input can take more than thirty attributes. A component that lists them all is long, and still one is missing on the day somebody needs it. So `Field` names only the props it uses itself, and passes the rest on without looking. The care goes into the few that both sides want: here the class.

## Step by step

**1. Take out what you use yourself.** All other props gather in `rest`:

```jsx
export default function Field({ label, hint, id, className = "", ...rest }) {
```

Because `label` and `hint` are taken out, they are not in `rest` any more, and cannot land on the input.

**2. Tie the label to the input.** `htmlFor={id}` on the label, `id={id}` on the input. We took `id` out of `rest`, so we have to give it back by hand.

**3. Spread the rest and join the classes.**

```jsx
<input {...rest} id={id} className={`box ${className}`} />
```

`{...rest}` writes each prop as if you had typed it there. When a name stands twice in a tag, the later one wins. The default `""` is for the fields without a `className`; without it their class would be `box undefined`.

## Common mistakes

- **`<input className="box" {...rest} />`** with `className` still in `rest`. The class of the form comes later and wins, so `Card number` loses its line and its tint.
- **`<input {...rest} className="box" />`.** Now ours wins and theirs is lost: the card number is not in wide letters. Changing the order does not help. The two have to be joined.
- **`<input {...props} />`.** Everything goes through, `label` and `hint` as well. The page looks right, but the input carries `hint="…"`, which HTML does not know.
- **One by one.** `type={type}`, `name={name}`, and so on: it works until you meet `readOnly`. Then anyone can type over the ration shop.
- **`{...rest}` on the `<div>` around it.** Then the box has the `id` and the `type`, and the input has nothing.

## The whole solution

[[code-tabs]]
