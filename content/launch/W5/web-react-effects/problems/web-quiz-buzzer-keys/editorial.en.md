## The idea

A key press goes to the element that has the focus and then up to the window. If the page should hear it wherever the focus is, somebody must listen on the window. The window is outside React, so this is a job for an effect. And whoever puts a listener there must also take it away again.

## Step by step

**1. Listen only while it is needed.** With no question open the effect stops at once:

```jsx
useEffect(() => {
  if (!isOpen) return;
  function onKey(event) { … }
  window.addEventListener("keydown", onKey);
  return () => window.removeEventListener("keydown", onKey);
}, [isOpen, question]);
```

**2. Clean up.** The function that the effect returns undoes its work. React calls it before the effect runs again, and when the component goes away. It needs the very same function, `onKey`, or nothing is removed.

**3. Name everything it reads.** `onKey` remembers the `question` of the draw in which it was made. With `question` in the list, the old listener goes and a new one comes that knows the present number.

**4. Buzz.** `event.key` is `"a"` or `"A"`, so make it a capital letter first. Then ring, add the line and close the question. Closing it cleans up the listener, so the second finger comes too late. The function in `setBuzzes((old) => …)` gets the newest list, and `buzzes` need not be in the effect's list.

## Common mistakes

- **No clean-up.** After the first buzz the listener is still there and still believes the question is open. The next key writes a second line, and the buzzer rings even when the quiz is in the cupboard.
- **Only `[isOpen]` in the list.** The host goes on from question 1 to question 2, and `isOpen` stays true. The old listener stays too and writes `Question 1`.
- **`onKeyDown` on the quiz itself.** It works right after the click on the button, as the focus is inside. One click beside it and the keys are dead.
- **Comparing with small letters only.** Caps Lock is on, and nobody can buzz.

## The whole solution

[[code-tabs]]
