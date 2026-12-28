## The idea

When the answers are known, do not let people type them. Let them choose. A list has two sides: the **text** a person reads, and the **value** the office gets. They need not be the same.

## Step by step

**1. Give every field a `name`.** Without it the browser leaves the field out when the form is sent. `id` is for the label, `name` is for the data:

```html
<input id="student" name="student" type="text">
```

**2. Write an option with two sides.** The words go between the tags, the code goes in `value`:

```html
<option value="V2">Rampur</option>
```

Leave `value` out, and the form sends the words themselves: `Rampur`.

**3. Start with a prompt.** `<option value="">Choose a route</option>` comes first. A list always shows some option; without a prompt it would show `Railway Station`, and a student in a hurry would ask for the wrong pass. The empty value lets the office see that nothing was chosen. Later you can add `required` to the `<select>`, and then the browser will not send the form with this option.

**4. Put the routes in groups.** `<optgroup>` goes around its options, and its name is in the `label` attribute:

```html
<optgroup label="Village routes">
  <option value="V2">Rampur</option>
  <option value="V7">Sonpur</option>
</optgroup>
```

The browser shows that name above the routes, and nobody can choose it.

**5. Give the reason some room.** A `<textarea rows="4">` shows four lines at once. It is not a limit: a longer text scrolls. It needs its closing tag, and what you write between the tags is already typed in for the student, so leave no spaces there.

## Common mistakes

- **Group names as disabled options.** They look like headings, but the routes do not belong to them.
- **A prompt without `value=""`.** Then the office gets a route called `Choose a route`.
- **`<optgroup>City routes</optgroup>`.** The name goes in `label`, not between the tags.
- **A one-line `<input>` for the reason.** You cannot start a new line in it, and only a part of a long text can be seen.

## The whole solution

[[code-tabs]]
