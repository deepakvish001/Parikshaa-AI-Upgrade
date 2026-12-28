## The idea

The browser does not see two boxes with two headings. It sees radio buttons and their `name`. Same name: one question, one answer. In the starter all six share `slot`, so the page asks one question with six answers, and a machine pushes the day out.

Two things must therefore be separate: the **names**, so that the answers do not fight, and the **ids**, so that the labels do not mix up.

## Step by step

**1. One name for each question.** Give the first three `name="day"` and the other three `name="machine"`. Now each group remembers its own choice. The arrow keys follow the name too: they move from one day to the next and never fall into the machines.

**2. A value for each answer.** The form sends the name and the value, not the words beside the button. `any` may stand in both groups, because `day=any` and `machine=any` are still different.

**3. An id for each button.** Two labels said `for="any"`, and the page had that id twice. A label then finds only the first one. Put the question's name in front, and no id can clash:

```html
<div class="choice"><input type="radio" name="machine" value="any" id="machine-any"><label for="machine-any">Any</label></div>
```

**4. The question itself.** "Any" alone says little: any what? The `<legend>` answers it for people who cannot see the box:

```html
<fieldset class="group">
  <legend>Machine</legend>
  …
</fieldset>
```

Most screen readers say the legend when you enter the group: "Machine, Any, radio button".

## Common mistakes

- **A different name on every button.** Then nothing pushes anything out, and `Saturday` and `Sunday` can both be chosen.
- **New names, old ids.** The page looks finished. Only the person who clicks on the second `Any` finds out.
- **A bold line in place of the `<legend>`.** Eyes connect it to the choices; a screen reader does not.
- **No value.** Whatever the student chooses, the form sends `day=on`.

## The whole solution

[[code-tabs]]
