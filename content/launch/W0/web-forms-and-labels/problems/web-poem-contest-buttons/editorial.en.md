## The idea

A `<button>` inside a form is not neutral. If you say nothing, the browser takes it as `type="submit"`, and pressing it sends the form. That is why Asha's poem left too early: all three buttons looked different, but to the browser they were the same button.

So ask of every button in a form: does it send, does it empty, or does it only run a script?

## Step by step

**1. The button that only runs a script.** The count is made by `script.js`. The button itself should do nothing to the form:

```html
<button class="small" id="count" type="button">Count the lines</button>
```

**2. The button that sends.** `submit` is already the default. Writing it is still good, because the next reader sees that it is on purpose:

```html
<button class="main" type="submit">Send my poem</button>
```

**3. The button that empties.** `reset` puts every field back to what it was when the page opened. Here that means empty. It needs no script:

```html
<button class="plain" type="reset">Start again</button>
```

**4. What Enter does.** When you press Enter in a one-line field, the browser looks for the form's first submit button and presses it for you. In the starter that was `Count the lines`. Now only one button is a submit button, so Enter can mean only one thing.

## Common mistakes

- **`type="clear"` or `type="count"`.** There is no such type. The browser does not complain; it goes back to `submit`, and the poem is sent again.
- **`type="button"` on all three.** Nothing is sent by mistake now, but nothing can be sent at all.
- **A link or a `<div>` that looks like a button.** A `<div>` cannot be reached with the Tab key, and a link should take people somewhere.
- **A reset button without need.** One wrong tap and a long form is gone. Offer it only when starting again is something people really want.

## The whole solution

[[code-tabs]]
