**Set the sizes of three parts in `style.css`.** The HTML and the looks are fixed.

- `width: 300px` is always 300 pixels.
- `max-width: 300px` is a limit: the box may be narrower, never wider. `100%` means the parent's width.
- A side margin of `auto` takes the free space on its side; if both sides are `auto`, they share it equally.

- **`.story`**: `680px` wide where there is room, in the middle of the page. On a narrower screen it fills the width. The page's side padding of `16px` stays.
- **`.photo`**: never wider than its column. The big picture shrinks and keeps its shape; the HTML gives it a height, so write `height: auto` too. The small one stays `200px` wide. A picture narrower than the column stands in its middle.
- **`.sign`**: always `220px` wide, with its right edge where the story's text ends.

**Show one more story** opens a third story, where the same holds. Nothing scrolls sideways from 320px up.
