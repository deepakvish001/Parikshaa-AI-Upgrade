At the festival you can sit down at six stalls and make something. The page draws one tile for each stall from the data in `stalls.ts`. **Finish the function `tile` in `tile.ts`.** The other files are fixed.

A tile is an `li` with the class `tile`. In it, in this order:

1. The picture: an `img` with the file `picture`, and `pictureText` as its `alt`.
2. The name as a link to `place`. It shows as written, whatever signs are in it.
3. A `p` with the free seats: `5 seats left`, `1 seat left`, or `Full` when there are 0.
4. A button `Book a seat`. A click calls `book`, which takes a seat and draws the tiles again. With 0 seats left the button is disabled.

**The types must agree.** The file you get has type errors: one property sits on the wrong kind of element, and one text gets a number. Submit does not pass while there is an error. Do not silence them: no `any`, no `as`, no `@ts-` comment.

**Example.** On **Saturday** the first tile is `Clay lamps`, a link to `#place-1`, with `5 seats left`. After one click on its button it says `4 seats left`. `Block printing` says `Full`, and its button is disabled.
