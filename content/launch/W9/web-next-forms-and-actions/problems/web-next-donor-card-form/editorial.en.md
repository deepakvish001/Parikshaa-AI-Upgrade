## The answer of an action

`useActionState(register, EMPTY)` calls the action when the form is sent and keeps what it returned. The action gets one more argument, first: the answer before this one. Here the answer has a message for each field, the typed text and the thanks. The form draws whatever the last answer says. A fixed mistake loses its message by itself, because every answer starts with an empty `errors`.

## Why the fields go empty

After an action React resets the form, as the browser does after sending one. A field then goes back to its `defaultValue`. So the answer carries the typed text, and each field takes it as `defaultValue`. After a good form that text is empty, and so is the field.

A `<select>` reads `defaultValue` only when it is first drawn. With `key={state.typed.group}` a new value makes a new select, which starts on the right option. Keeping the choice in `useState` does not help here: the reset changes the select on the page, and React sees no new value to write.

## Before the script

On a slow phone the HTML is there seconds before the script. React writes a server action into the HTML as a normal form that is sent with `POST`, and the answer comes back as a whole page. That works only if `action` is the server's function, or what `useActionState` made of it. A function of ours around it lives in the browser alone, and until the script comes the button does nothing.

[[code-tabs]]

## For people who do not see the red

`aria-invalid` says that a field is wrong, and `aria-describedby` joins the message to it. A screen reader then reads both when the field gets the focus.
