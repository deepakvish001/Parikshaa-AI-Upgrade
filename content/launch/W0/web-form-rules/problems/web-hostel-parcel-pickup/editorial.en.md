## The idea

A field can help before any mistake is made. It can open the right keypad, offer what the phone already knows, and stop at the right length. Each of these is one attribute, and each has its own job.

## Step by step

**1. Say what the field is about.** `autocomplete` holds a word from a fixed list in the HTML standard. The browser then knows which saved value fits:

```html
<input id="student" name="student" type="text" autocomplete="name" required>
<input id="mobile" name="mobile" type="tel" autocomplete="tel" required>
```

The word must be one from the list. `phone` or `mobile` mean nothing to a browser.

**2. Decide what the code is.** It is made of figures, but nobody adds it up. It is a text, like a roll number. In a `type="number"` field, the up arrow key turns `004812` into `4813`. Such a field also ignores `minlength` and `maxlength`. So the type is `text`:

```html
<input id="code" name="code" type="text" inputmode="numeric"
       minlength="6" maxlength="6" autocomplete="one-time-code" required>
```

**3. Ask for the keypad.** `inputmode="numeric"` changes only the keyboard on the screen. It tests nothing: on a laptop, letters can still be typed.

**4. Set both lengths.** `maxlength` stops the typing after 6 characters. `minlength` works later: when the form is sent, a code of 4 is refused. An empty field passes `minlength`, so `required` is still needed.

**5. Give the note a limit.** `maxlength` works on a `<textarea>` in the same way.

## Common mistakes

- **`type="number"` for a code, a PIN or a phone number.** Use it only for an amount: something you could add one to.
- **Only `maxlength`.** Then `4812` reaches the desk, and nobody finds the parcel.
- **A made-up word in `autocomplete`.** The page shows no error, but the phone cannot offer the right value.
- **`inputmode` as a rule.** It helps the typing and refuses nothing.

The two lengths look only at what a person types or changes. A value that is written in the HTML at the start is not tested by them.

## The whole solution

[[code-tabs]]
