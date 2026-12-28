## The idea

An `<input>` is not one thing. Its `type` tells the browser what kind of answer is coming, and the browser then brings the right tool: a keyboard, a calendar, a file picker. You write one word, and the person on the phone saves many taps.

## Step by step

**1. Ask what the answer is.** A day? A file? An address with `@`? The table in the task gives the need, and each need has its own word:

```html
<input type="email" id="mail" name="mail">
<input type="date" id="visit" name="visit">
<input type="file" id="report" name="report">
```

`email` does one more job: when the form is sent, the browser stops an answer such as `asha.gmail.com` and says what is missing.

**2. Look up a village.** `type="search"` works like a text field, but it tells the browser and the screen reader that this is a place to search. Many browsers also show a small cross that empties it.

**3. Age and mobile number are not the same kind.** Both are digits, so where is the difference? Ask: "Does it make sense to add 1 to it?"

```html
<input type="number" id="age" name="age">
<input type="tel" id="mobile" name="mobile">
```

One year older makes sense. A mobile number plus 1 is some other person. `number` may show little arrows, and code that reads the answer as a number turns `09876` into `9876`. `tel` keeps the digits as they were typed, and phones open the dial keys for it.

**4. Leave the name alone.** Names can have spaces, dots and any letters, so `text` is right.

## Common mistakes

- **`number` for everything with digits.** Phone numbers, PIN codes and roll numbers are not for counting.
- **A `placeholder` such as `dd/mm/yyyy` on a text field.** It only asks nicely; people still type `5 Jan`.
- **Typing the tag again and losing `name`.** The field still works on the page, but its answer is not sent.
- **Trusting the `type` alone.** A server must still check what it gets.

## The whole solution

[[code-tabs]]
