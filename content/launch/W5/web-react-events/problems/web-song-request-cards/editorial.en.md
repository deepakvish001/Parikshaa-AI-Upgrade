## The idea

A click travels. It starts at the innermost element under the mouse, then goes to its parent, then to the parent of that, and each `onClick` on the way runs. So one handler on the card hears a click on the title, the name, the note and the space between them.

The same journey is the trap. A click on Remove also reaches the card. `event.stopPropagation()` ends the journey at the button.

## Step by step

**1. One handler on the whole card.**

```jsx
<li className="song" onClick={() => onPlay(song.id)}>
```

**2. The title needs nothing.** It is a real button, so Enter and Space on it make a click. That click travels up to the card like any other, and the keyboard works for free.

**3. Remove stops the click, then does its work.**

```jsx
function handleRemove(event) {
  event.stopPropagation();
  onRemove(song.id);
}
```

**4. Give it to the button:** `onClick={handleRemove}`. React hands the event over by itself.

## Common mistakes

- **Remove without `stopPropagation()`.** The card goes away, and its song starts all the same.
- **The handler on the title as well.** One click then runs both, and the count goes up by 2.
- **The handler on the title alone.** The rest of the card looks like something to tap, but nothing happens.
- **Asking what was clicked by its class.** `event.target` is the innermost element. On the cross that is the `span`, not the button, so the check misses it and the song plays.

## The whole solution

[[code-tabs]]
