A family has moved and fills in the form for its ration card. But its five inputs do not know what they are for. **Finish the component `Field` in `field.jsx`.** The form, `ration-form.jsx`, is given. It uses `Field` five times, with other props each time:

```jsx
<Field label="Mobile number" hint="10 digits, without +91."
  id="mobile" name="mobile" type="tel" inputMode="numeric" maxLength={10} placeholder="98xxxxxx10" />
```

You need not write all these names: in the brackets of the function, `function Bag({ colour, ...rest })` puts every prop but `colour` into one object, `rest`. And `<input {...rest} />` gives the input everything that is in `rest`.

Each field has, from top to bottom:

- a `<label>` with the text `label`. It belongs to the input: its `htmlFor` is the `id` that the form gives.
- an `<input>` that gets **everything else** the form gives, whatever it is
- the `hint` in an element with the class `hint`

Two rules for the input:

- It always has the class `box`, for its look. If the form gives a `className` too, the input has both, like `box code`.
- `label` and `hint` do not appear on it as attributes.

**Example.** `Mobile number` is an input of type `tel` for at most 10 characters, with the placeholder `98xxxxxx10`. The input of `Card number` has the classes `box` and `code`.
