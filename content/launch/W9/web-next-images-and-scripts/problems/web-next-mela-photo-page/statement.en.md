The winter mela is on, and Nadipur Today has a photo story about it at `/winter-mela`. The captions are ready. Many people read it on a phone with a slow connection.

**Put a picture above each caption, in `app/winter-mela/page.tsx`.** The four files stand in the same folder as the page. Import each one there, and draw it with `Image` from `next/image`.

| Place | File | `alt` |
|---|---|---|
| 1 | `evening.svg` | `A big wheel and three stalls under a string of flags` |
| 2 | `sweets.svg` | `A cook at a wide pan beside a heap of jalebis` |
| 3 | `potter.svg` | `A potter at the wheel in front of two shelves of pots` |
| 4 | `kabaddi.svg` | `A raider and three defenders on a kabaddi court` |

- Each picture stays in the `<figure>` of its caption.
- **The first picture** is on the screen when the page opens. The browser must ask for it at once, before other pictures: its `loading` is `eager` and its `fetchPriority` is `high`.
- **The other three** are loaded only when the reader comes near: their `loading` is `lazy`, and none has high priority.
- **No caption may move when a picture arrives.** So the browser must know the true width and height of each picture from the start. The four files have different shapes. Do not type any width or height yourself.

The style sheet is ready. It makes every picture as wide as the story.

Example: `potter.svg` is 900 wide and 1200 high. In a story 300 wide, its place is 400 high even before the file has come.
