Each part of this page, such as a counter or the queue board, asks for the window that it stands in. Now every part hears of a made-up window 9. **Write `PostWindow` and `usePostWindow` in `post-window.tsx`, and `Unit` and `useUnit` in `unit.tsx`.** The hall and the parts are fixed and use all four.

- **`usePostWindow()`** gives the `WindowData` (see `office.ts`) of the `<PostWindow>` that the part stands in, however deep.
- **Each window keeps its own tokens.** At the start `served` is `null` and `waiting` is `queue`. `callNext()` moves the first waiting token to `served`. With nobody waiting it does nothing.
- **Outside any window** `usePostWindow()` throws an `Error` with exactly this message: `This part needs a PostWindow around it.` The page shows it in place of the part, and all else goes on working.
- **`useUnit()`** gives the `name` of the `<Unit>` around the part. Without one it gives `"kg"` and throws nothing.

Window `0` is a window like any other.

**Example.** At the start the queue board stands in the passage, and the message is there instead. Choose At window 3: the board says `Window 3: 3 waiting`. The letter at window 0 weighs `40 g`, for a `Unit` stands around it. The parcel at window 3 has none: `2.4 kg`.
