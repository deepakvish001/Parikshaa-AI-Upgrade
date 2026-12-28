People join a kite-making workshop with this form. It should help, not scold. **Make the component `WorkshopForm` work in `workshop-form.jsx`.** The other files are fixed. Keep the labels, the ids and `noValidate`.

| Field | Right when | Error text | Id of the error |
|---|---|---|---|
| Full name | something other than spaces | `Write your name` | `person-error` |
| Phone | exactly 10 digits and nothing else | `Write 10 digits` | `phone-error` |
| Batch | Morning or Evening is chosen | `Choose a batch` | `batch-error` |

- **When.** No error while a person first types in a field. Once a field has been left, or the form was sent, its error shows whenever its value is wrong. It goes as soon as the value is right.
- **How.** A field that shows an error has `aria-invalid="true"`, and its `aria-describedby` holds the id of the error. Other fields are not marked.
- **Join the workshop**, or Enter in a field, sends the form without loading the page again. If anything is wrong, all errors show, the focus goes to the first wrong field on the page, and `#result` is empty.
- If all is right, `#result` says `Asha, you are in the Evening batch`.

**Example.** Type `98` in Phone: no error. Press Tab: `Write 10 digits`. Press **Join the workshop**: three errors, and the focus is in Full name.
