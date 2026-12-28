Ritika's chat with her warden is one long page, and the box to write in is far below. Make it a real chat window. **Write the layout in `style.css`.** The HTML and `chat.js` are fixed.

**The window**

- `.chat` is exactly as tall as the screen: `.chat-head` at the top, `.composer` at the bottom, `.talk` in all the space between.
- In `.talk`, `.pinned` stays in sight and only `.messages` scrolls. The page itself never scrolls.
- The `.day` label of the messages in view stays at the top of `.messages`, `8px` from its edge.

**The messages**

- A `.msg` is as wide as its words, up to `80%` of the space inside the padding of `.messages`. It stands at the left, a `.msg.mine` at the right.
- Even a long link breaks inside its message. Nothing scrolls sideways, from `320px` up.

**The composer**

- `.attach`, `.field` and `.send` stand in one row, `8px` apart. The buttons stay `44px` wide; `.field` takes the rest.
- `chat.js` makes the field taller as you type, up to 4 lines. All three bottom edges stay in line, and the messages give up the space.

For example: at `1024px` by `768px` the window is `768px` high, with the last message, `Noted!`, above the composer. Go to Monday's link with the keyboard: only the messages move, and `Monday, 3 August` is at the top.
