Somebody pasted the form of a yoga camp from an old HTML page into a React component. Now the page is empty: the file does not build. **Repair the component `CampForm` in `camp-form.jsx`.** The other files are fixed. Studio lists the errors with their lines; one open tag may cause several. When none is left, the page shows.

The HTML in a component is called **JSX**, and three things differ:

- **Every tag closes.** If nothing stands inside, a slash closes it: `<br />`, `<hr />`, `<input ... />`.
- `class` is written `className`.
- `for` on a label is written `htmlFor`.

No `class=` and no ` for=` may be left in the file, even if the page works with them. Everything else stays: elements, texts, classes, ids and names, also the line break and the dotted line.

In the end you see a sunrise over hills and a cream card with two fields, a tick box and a red button. A click on the words `Your name` puts the cursor into that field.

**Example.** Write `Asha`, leave the batch at `Beginners`, tick `Ginger tea after class` and press `Keep my mat`. The page (this part is given) answers: `Asha, your mat is kept: Beginners, with tea.`
