## The idea

A form loses answers in two ways: the browser does not **check** a field, or it does not **send** it. Put each symptom under one of the two, and the cause is near.

## Step by step

**1. The button.** `type="button"` sends nothing. `type="submit"` does.

**2. Empty applications.** The form has `novalidate`, which switches off every rule when it is sent. Remove it from `apply` only. In `lookup` it is there by wish: without it the browser would stop an empty question, and the office could not answer.

**3. The school code.** `pattern="/[A-z]{3}-[0-9]{3}/"` has two faults:

- The slashes come from JavaScript. In HTML they are a part of the value, so only `/DWD-118/` fits.
- `[A-z]` runs through the character table from `A` to `z`. The small letters are in it, and signs such as `_` too.

```html
<input id="school" name="school" type="text" pattern="[A-Z]{3}-[0-9]{3}" … required>
```

**4. Where the student lives.** Radios are one group when they share a `name`. Here each has its own, so they do not know each other:

```html
<input type="radio" name="stay" value="home" required>
```

`required` on one radio is enough for the group. On all three it is easier to read.

**5. The phone number** stands in the side box, outside the form. `form="apply"` ties it, and its `required` then counts too. You can also move the field into the form.

**6. The scheme** is `disabled`, and such a field is never sent. `readonly` keeps it closed and sends it.

**7. The two lines.** `aria-describedby` takes a list of ids with **spaces** between them. With the comma, the browser looks for an id called `income-who,` and finds none:

```html
<input id="income" … aria-describedby="income-who income-paper">
```

## Common mistakes

- **`novalidate` removed everywhere.** The application is repaired and Check status is broken.
- **Only the slashes removed.** `DWD-118` fits now, but `dwd-118` fits too. Test a wrong value after each repair.
- **`disabled` removed and nothing put in its place.** The scheme arrives, but a student can type another one.
- **`aria-describedby` written two times.** The browser keeps the first attribute and drops the second.

## The whole solution

[[code-tabs]]
