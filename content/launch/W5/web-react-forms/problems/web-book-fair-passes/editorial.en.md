## The idea

Nothing on this page follows the fields while someone types. Their values matter only when the form is sent. So the browser may keep them, as it always does, and we read all of them at that moment. Only the list of passes is state.

## Step by step

**1. Give each field a first value.** `defaultValue` fills the field at the start and then leaves it to the person.

```jsx
<select id="day" name="day" defaultValue="Saturday">
```

**2. Listen to the form, not to the button.** The button and Enter both cause a `submit`. So one `onSubmit={makePass}` on the form catches both.

**3. Keep the page, and read the fields.**

```jsx
event.preventDefault();
const form = event.currentTarget;
const { visitor, city, day } = Object.fromEntries(new FormData(form));
```

Without the first line the browser sends the form itself and loads the page again. `FormData` collects every field that has a `name`, and `Object.fromEntries` turns that into an ordinary object.

**4. Add the pass to a new list.**

```jsx
setPasses([...passes, `${visitor}, ${city}, ${day}`]);
```

**5. Get ready for the next visitor.**

```jsx
form.reset();
form.elements.visitor.focus();
```

`reset()` puts each field back to its `defaultValue`. A button with `type="reset"` does the same without any code of ours.

State for each field works as well. Then you write the way back yourself.

## Common mistakes

- **`value="Nagpur"` without `onChange`.** React holds the field at that text, and nobody can type another city.
- **The work on the button's `onClick`.** If the button does not send the form, Enter does nothing. A volunteer with a long queue will use Enter.
- **Forgetting the focus.** The form looks ready, but the focus is still on the button. The next name is typed into nothing.

## The whole solution

[[code-tabs]]
