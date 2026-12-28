## The idea

The form is what the person sees, the draft is its copy in `localStorage`. The copy must be made **at every key**, because nobody announces that the battery is about to die. And since the storage keeps only text, the three values travel as one piece of JSON.

## Step by step

**1. Save at every key.** The `input` event of each field rises up to the form. One listener there hears all three, the list too:

```js
form.addEventListener("input", () => {
  const draft = { room: room.value, kind: kind.value, details: details.value };
  localStorage.setItem(KEY, JSON.stringify(draft));
});
```

Save the whole draft each time. It is small, and it can never be half old and half new.

**2. Fill it in when the page opens.** `getItem` gives `null` if there is no draft, so ask first:

```js
const saved = localStorage.getItem(KEY);
if (saved !== null) {
  const draft = JSON.parse(saved);
  room.value = draft.room;
  kind.value = draft.kind;
  details.value = draft.details;
}
```

Setting the `value` of a list chooses the option with that value.

**3. Clean up after sending.** Use the room in the message before the form is emptied, then remove the key:

```js
statusLine.textContent = `Complaint sent for room ${room.value}`;
form.reset();
localStorage.removeItem(KEY);
```

## Common mistakes

- **Listening for `change`.** In a text field it comes only on leaving the field. The long "Tell us more" text is then lost exactly when it hurts.
- **Reading `draft.room` when there is no draft.** `JSON.parse(null)` gives `null`, and the next line is an error on the very first visit.
- **Forgetting the list.** The two written fields return, and the choice says "Choose one" again.
- **Keeping the draft after sending.** At the next visit the old complaint stands there, and someone sends it twice.

## The whole solution

[[code-tabs]]
