## The idea

An `<input>` can carry its own rules. Before a form is sent, the browser tests each field against them. If one fails, nothing is sent, the first wrong field gets the focus, and the browser says what is wrong. You only write down the rules.

## Step by step

**1. What must be there.** `required` holds back an empty field. It has no value: the word alone is enough.

```html
<input id="stall" name="stall" type="text" required>
```

**2. Limits for a number.** `type="number"` brings `min`, `max` and `step`:

```html
<input id="feet" name="feet" type="number" min="6" max="22" step="4" required>
```

The steps are **counted from `min`**. From 6, in steps of 4, you reach 6, 10, 14, 18 and 22. If `min` were missing, the counting would start at 0, and the right sizes 6 and 10 would be refused while 8 went through.

**3. Limits for a date.** A date field knows `min` and `max` too. In the code a date is always written year, month, day, with two digits for month and day:

```html
<input id="day" name="day" type="date" min="2027-01-12" max="2027-01-18" required>
```

The person may see the date in another order on the screen. That depends on the browser's language. The value that is sent keeps the form `2027-01-13`. Both limits are allowed days.

**4. A field that may stay empty.** Helpers gets `min="1" max="4"`, but no `required`. The limits test only what is there, so an empty field passes. A number field has steps of 1 unless you say otherwise, so `2.5` is refused as well.

## Common mistakes

- **`min="1"` with `step="4"`.** Then the good values are 1, 5, 9, 13, 17 and 21. A person who wants 10 feet cannot book.
- **A date like `2027-1-18`.** The browser cannot read it, so it ignores the limit and shows no error.
- **`min` and `max` as if they meant "must be filled in".** An empty date passes them. Only `required` asks for a value.
- **`required` on every field.** Then a person without helpers must invent one.

These rules help the person who fills in the form. A real server still tests each booking again, because a request can be sent without this page.

## The whole solution

[[code-tabs]]
