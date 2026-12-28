Kaveri Hostel wants its mess feedback on a web page. The styles are ready. **Write the form in `index.html`** so that everyone can fill it, also someone who uses a screen reader or only a keyboard.

Put these five things inside the `<form>`, in this order:

1. **Your name**: a one-line text field, `name="student"`. It must be `required`.
2. **Meal**: a drop-down list (`<select>`), `name="meal"`, with three options: `Breakfast`, `Lunch`, `Dinner`.
3. **How was the food?**: a group of three radio buttons, all with `name="rating"`: `Good`, `Okay`, `Bad`. Only one can be chosen at a time. Put the group in a `<fieldset>`, and write the question in its `<legend>`.
4. **What should we change?**: a field for a longer text (`<textarea>`), `name="note"`, that takes at most 200 characters.
5. **Send feedback**: the button that sends the form.

**Labels.** Each field has a real label with exactly the words in bold above; each radio button has the label `Good`, `Okay` or `Bad`. A click on a label must reach its field. A `placeholder` is not a label.

Nothing is chosen or filled in at the start, except that the list shows its first option. You do not need any JavaScript.
