**Write the form in `index.html`** so that everyone can fill it, also with a screen reader or only a keyboard. The styles are ready.

Put these five things inside the `<form>`, in this order:

1. **Your name**: a one-line text field, `name="student"`, `required`.
2. **Meal**: a drop-down list (`<select>`), `name="meal"`, with the options `Breakfast`, `Lunch`, `Dinner`.
3. **How was the food?**: three radio buttons, all with `name="rating"`: `Good`, `Okay`, `Bad`. Only one can be chosen. Put them in a `<fieldset>` with the question in its `<legend>`.
4. **What should we change?**: a longer text field (`<textarea>`), `name="note"`, at most 200 characters.
5. **Send feedback**: the button that sends the form.

**Labels.** Each field has a real label with exactly the bold words above; each radio button has the label `Good`, `Okay` or `Bad`. A click on a label must reach its field. A `placeholder` is not a label.

Nothing is chosen or filled in at the start, except that the list shows its first option. No JavaScript is needed.
