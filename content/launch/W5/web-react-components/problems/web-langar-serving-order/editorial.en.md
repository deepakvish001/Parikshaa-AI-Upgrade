## The idea

A person who sees the page sees the dish move. A person who listens needs the same news in words, and the focus must not get lost on the way. So each step does three things: it changes the order, keeps the focus on the dish and says what happened.

## Step by step

**1. One function for every way to move.** The buttons and the keys all end in `move(dish, to)`. A place outside the line is brought back to the nearest one:

```tsx
const place = Math.min(Math.max(to, 0), last);
```

If that is the place where the dish already is, nothing moves and the message says `already first` or `already last`.

**2. Keys on the row.** A key pressed on a button also reaches the `<li>` around it, so one `onKeyDown` serves both buttons. `preventDefault()` stops the page from scrolling.

**3. `key={dish.id}` holds the focus.** React moves the row that is there, with its buttons. The button with the focus is still the same button.

**4. A region that waits.** The empty `<p role="status">` is on the page from the start. A screen reader knows it, and hears what comes into it.

**5. The same words, but a new message.** Press `Earlier` on the first dish twice. The text is equal both times, so React changes nothing in the page, and nothing is heard. A count makes each message different:

```tsx
<p role="status">
  <span key={message.count}>{message.text}</span>
</p>
```

A new `key` gives a new `<span>`. The region stays, its content is new, and so it is said again.

## Common mistakes

- **Only a string in the region.** Each new text is heard, but the second `Kheer is already last` is silent.
- **The region comes with its first message**, as in `{text && <p role="status">…}`. The reader did not know it yet. For the same reason the `key` belongs on the `<span>`, not on the region.
- **`key={i}`.** The focus stays at its place in the line, and there is another dish now. The next key press moves the wrong one.
- **`disabled` at the ends.** The button turns off under the person's finger. The focus is lost, and nobody says why.

## The whole solution

[[code-tabs]]
