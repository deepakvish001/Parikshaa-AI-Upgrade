**Write `prompt-box.jsx`**: a prompter box that a director's desk controls through a `ref`. Now the box does not answer. The other files are fixed. Keep the class `prompt` and one `li` for each line.

- **The desk's `ref`** gets an object with just these four functions, not the element: `next()`, `back()`, `toStart()`, `toRole(name)`. `next` on the last line and `back` on the first do nothing. Two calls in one press count as two.
- **`toRole`** goes to the role's next line after the present one, and from the end round to the start. It returns `true`, or `false` if the role has no line here: nothing moves.
- **The present line** alone has `aria-current="true"`. Call `onLine` with its number, from 1, at the start and at each change. A click makes a line present.
- **Scrolling.** A new present line is whole in view inside the box. If it already was, the box does not move. The page never scrolls.
- **Keys.** The box is one Tab stop (`tabindex` `0`); there `ArrowDown`, `ArrowUp`, `Home` and `End` only move the present line. The desk's buttons keep the focus.
- Another `scene` starts at line 1.

**Example.** At the start, **Skip two** (it calls `next` twice) shows `Line 3 of 14 · Lakshmana`. **Go to role** with Kevat then goes to line 4.
