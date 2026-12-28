## The idea

We see that `Rasam` is a name because it is short and stands above a sentence. The browser sees ten equal paragraphs. In a `<dl>` every line says what it is: a word or a meaning. A screen reader (the program that reads a page aloud) can then tell the guest which is which.

## Who belongs to whom?

The order decides. A `<dd>` belongs to the `<dt>` just above it. So no number and no extra attribute is needed.

- **Two meanings.** `Rasam` has two `<dd>` one after the other. Both still belong to `Rasam`, because no new `<dt>` has come yet.
- **Two names.** Kolkata says puchka, Delhi says golgappa. Put both `<dt>` together, and the meaning after them belongs to both:

```html
<dt>Puchka</dt>
<dt>Golgappa</dt>
<dd>A crisp hollow puri, filled with potato and tamarind water.</dd>
```

## Common mistakes

- **Bold names in a `<ul>`.** It looks right, but bold is only thick ink. Name and meaning are no pair any more.
- **Both names in one `<dt>`.** `Puchka, Golgappa` is then one long word. A program that looks for golgappa finds no such term.
- **The meaning written twice.** One `<dd>` for each name works today. Tomorrow somebody corrects only one of them.
- **A new `<dl>` for every dish.** That makes four lists of one dish each, not one menu.
- **A heading inside the `<dl>`.** Its place is above. Only `<dt>`, `<dd>`, or a `<div>` that holds such a group, may stand directly inside.

Use a `<dl>` for every name with its value: words of a lesson, questions and answers, or "Date", "Place", "Time" on an invitation.

## The whole solution

[[code-tabs]]
