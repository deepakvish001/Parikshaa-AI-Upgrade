Two bells hang at the door of the hill temple, and a board counts how often they ring. The bells and their ropes are drawn, but nothing happens when you pull. **Make the component `BellRope` in `bell-rope.jsx` ring its bell.** The other files are fixed.

`BellRope` gets two props:

- `bell` is the bell's name, such as `big bell`.
- `onRing` is a function. Each call of it rings this bell once. The board then adds 1 to its number and names the bell.

What the page must do:

- **Before any click** the board says `Rings today: 0` and `No bell has rung yet`.
- **One click** on a button is **one ring** of that bell, every time.
- Each bell keeps its real button with the text `Ring the big bell`, with its own name. Enter and Space ring it too.

The button `Evening bells` below is ready. It hangs the `aarti bell` in place of the small one. That change alone rings nothing.

**Example.** Click `Ring the small bell`: the board says `Rings today: 1` and `Last: small bell`.
