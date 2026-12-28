## The idea

There are two ways to close a field, and they are not the same thing.

| | Can be changed | Can get the focus | Is sent |
|---|---|---|---|
| `readonly` | no | yes | yes |
| `disabled` | no | no | no |

So ask two questions about each field: may the student change it, and must the board receive it?

## Step by step

**1. Roll number** must arrive, and students copy it. That is `readonly`:

```html
<input id="roll" name="roll" type="text" value="0418273" readonly>
```

**2. Exam centre** must not arrive. That is `disabled`. The value is still seen on the page.

**3. Subjects** is a group. `disabled` on the `<fieldset>` switches off every field inside it, also one that someone adds next year:

```html
<fieldset class="group" disabled>
```

Only fields inside the first `<legend>` stay open, and here the legend holds text alone.

**4. Exam session** is the hard one. It must arrive, so `disabled` alone is wrong. But a `<select>` has no `readonly`: the browser ignores the word. There is only one possible value, so a list is not needed at all. A text field with the same `name` does the work:

```html
<input id="session" name="session" type="text" value="March 2027" readonly>
```

Another right way: keep the `<select>` as `disabled` without a `name`, and add `<input type="hidden" name="session" value="March 2027">`.

## Common mistakes

- **`disabled` on Roll number.** It looks right on the page, but the board gets a correction and does not know whose it is.
- **`readonly` on a `<select>`.** Nothing changes: the student can still pick July. Checkboxes and radios have no `readonly` either.
- **`readonly` on Exam centre.** The value is still sent.
- **`disabled` on each subject.** It works today. The next subject that someone adds is open.

Both attributes are only a help in the browser. A person with some knowledge can still send any value, so the board's server must check the roll number again.

## The whole solution

[[code-tabs]]
