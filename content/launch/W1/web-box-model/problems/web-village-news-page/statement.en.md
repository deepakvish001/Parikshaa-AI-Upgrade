The children of Neemgaon write a news page. On a laptop its lines run from edge to edge and tire the eye, and on a phone the big picture pushes the page sideways. **Set three sizes in `style.css`.** The HTML and the looks are fixed.

What you need:

- `width: 300px` is always 300 pixels, on any screen.
- `max-width: 300px` is a limit: the box may be narrower, never wider. `100%` means the width of the parent.
- A side margin with the value `auto` takes all the free space on its side. If both sides are `auto`, they share it equally.

What each part should do:

- **`.story`**: `680px` wide where there is room, and in the middle of the page. On a narrower screen it fills the width that is there. The page's side padding of `16px` stays.
- **`.photo`**: never wider than its column. The big picture shrinks and keeps its shape; the HTML gives it a height, so write `height: auto` too. The small one stays `200px` wide. A picture narrower than the column stands in its middle.
- **`.sign`**: always `220px` wide, with its right edge where the text of the story ends.

**Show one more story** opens a third story, and the same holds there. Nothing scrolls sideways from 320px up.
