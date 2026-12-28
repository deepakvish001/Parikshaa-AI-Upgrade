## The idea

A form is a talk between the page and a person. Each field must be able to say what it asks for, even to someone who cannot see the page. In HTML that is the job of `<label>`, and of `<legend>` for a group.

## Step by step

**1. Join each label to its field.** Give the field an `id`, and write the same word in the label's `for`:

```html
<label for="student">Your name</label>
<input id="student" name="student" type="text" required>
```

Now a click on the words puts the cursor in the field, and a screen reader says "Your name, required". The `name` is a different thing: it is the key the server gets.

**2. Choose the element that fits.** One short line is an `<input>`. A few fixed choices are a `<select>`. A longer text is a `<textarea>`, and `maxlength="200"` stops it at 200 characters.

**3. Group the radio buttons.** The shared `name="rating"` is what makes them one choice. The question belongs to the whole group, so it goes in the `<legend>`:

```html
<fieldset>
  <legend>How was the food?</legend>
  <label><input type="radio" name="rating" value="good"> Good</label>
  <label><input type="radio" name="rating" value="okay"> Okay</label>
  <label><input type="radio" name="rating" value="bad"> Bad</label>
</fieldset>
```

Here each radio sits inside its label. That joins them without any `id`, and the words become a bigger place to tap on a phone.

**4. End with a submit button.** Inside a form, `type="submit"` also works when someone presses Enter in the name field.

## Common mistakes

- **A placeholder in place of a label.** It goes away with the first letter, so you can no longer see what the field was for.
- **A different `name` on each radio.** Then `Good` and `Bad` can both be chosen.
- **A bold paragraph as the question.** It looks right, but a screen reader only says "Good, radio button", and nobody knows what is good.
- **A `for` that no `id` matches.** The page shows no error; click each label once to test it.

## The whole solution

[[code-tabs]]
