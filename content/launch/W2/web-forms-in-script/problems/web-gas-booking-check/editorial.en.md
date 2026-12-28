## The idea

Be **late** to complain and **quick** to forgive. A message appears when the person has finished with a field, and goes at the very key that repairs it. So three events have three different jobs, and all of them use one function, `show`, to bring a field up to date.

## Step by step

**1. Leaving the field.** `blur` comes when the focus goes away:

```js
field.addEventListener("blur", () => {
  if (field.value !== "") show(field);
});
```

An empty field stays quiet. Perhaps the person is only passing through with Tab.

**2. Each key.**

```js
field.addEventListener("input", () => {
  if (errorOf(field).textContent !== "") show(field);
});
```

The page itself is the memory: if a message is there, keep it true. When the field becomes right, `show` empties the line, and from the next key the field is quiet again. That is rule 4, with no extra code.

**3. Sending.** `fields.filter((field) => !show(field))` checks both fields afresh. The first in the list gets the focus.

The CSS keeps room for the messages. Otherwise a message that appears on `blur` pushes the button down in the middle of a click, and the click can miss it.

## Common mistakes

- **`show` on every key.** After the first digit the page says `10 digits needed, you have 1`. True, but rude.
- **Only `blur`.** The tenth digit is there, and the message still says 9.
- **Trusting the page on submit.** Untouched fields have no message, so an empty form is booked.
- **A flag that is never reset.** With "was wrong once", an extra digit after the correction brings the message back at once.

## The whole solution

[[code-tabs]]
