The counter page of a cyber cafe uses one part, `Action`, for everything you can press. Right now it draws only the words. **Write `Action` in `action.jsx`.** The other files are fixed; `counter.jsx` shows every use.

- **Link or button.** With an `href` it is an `a`. Without one, or when `href` is `undefined`, it is a `button`.
- **A button has the type `button`** unless the page gives another `type`: only Send to the printer sends the form. A link gets no `type`.
- **Class.** It always has the class `action`, and after it the page's `className` if there is one: `action danger`. Without one it is just `action`.
- **Everything else the page gives** is on the element too: `onClick`, `disabled`, `id`, `target`, `rel`, `download`, `aria-*`.
- **`ref`** is a prop as well. The page uses it to put the focus on the element itself. After the question about ending the session is answered, the focus is back on the action that asked it.

**Example.** One more, One more, One less, Send to the printer: the line says `Sent: 2 pages for seat 4, ₹10`, and before the last press it says `Nothing sent yet`. End the session, then No, go on: the question is gone and End the session has the focus.
