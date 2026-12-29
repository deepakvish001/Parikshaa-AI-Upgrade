**Finish the component `PinnedNote` in `pinned-note.jsx` so that each note shows what the board puts into it.** A note on a society notice board has a pin and a title; today only the titles can be seen. The board, `society-board.jsx`, is given. It uses your component with an opening and a closing tag:

```jsx
<PinnedNote title="No water on Thursday">
  <p>The tank will be cleaned…</p>
</PinnedNote>
```

Everything between the two tags reaches your component as a prop with a fixed name, `children`. You take it in the brackets like `title`, and put it on the page in braces like any other value.

Each note is an element with the class `note`. In it stand, from top to bottom:

- the pin (it is there already)
- the title in an `<h2>` (it is there already)
- below the title, everything from between the tags, once, and in the same order

A button in a note must work, and a note may hold another note.

**Example.** The note `Sunday clean-up: bring` shows its title and below it a list of three things: `Gloves`, `Old newspapers`, `A jute bag`.
