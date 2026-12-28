## The idea

A phone in the hand has not moved yet. If every arrow changes the board, then Escape, Undo and the count of the bench each need a repair of their own. So keep two things apart: **the saved board, and the spot where the held phone would land**. The page shows the second laid over the first.

## Step by step

**1. One small shape.** A `Spot` is a phone with a list and a place. One function does all the moving:

```tsx
putAt(board, spot) // the board with this one phone at that spot
```

**2. The board on the page is worked out.**

```tsx
const shown = held === null ? saved : putAt(saved, held);
```

An arrow only changes `held`. Escape is `setHeld(null)`. Putting down saves `putAt(saved, held)`.

**3. Count the room on `shown`.** There the held phone has left its old list, so a phone lifted from a full bench can go back.

**4. Undo keeps spots, not boards.** Before each move, note where the phone stood. Undo calls `putAt` with the last note. A phone added since is not touched. If the old spot equals the new one, note nothing.

**5. Focus after the drawing.** A card in another list is a new element, and the old one took the focus with it. A handler writes down the phone's id, and a layout effect focuses that handle. The last Undo uses the same way out, because its button is now disabled.

## Common mistakes

- **Room counted on the saved board.** The full bench refuses its own phone.
- **Whole boards in the history.** Undo throws away the job that came in later.
- **Each arrow as a move.** Undo then walks back one arrow at a time.
- **Nowhere for the focus.** Undo is disabled after the last move, and the next key goes nowhere.
- **Space handled twice.** A button already turns Space and Enter into a click. Listen for the arrows and Escape only.

## In the interview

Take ten minutes for the state and say it aloud: saved, held, moves. Write `putAt` and Send on first, since they show a working board early. Then pick up, arrows and Escape, then Undo. Leave the form and the focus after the last Undo for the end, but test the focus between lists as soon as arrows work. The interviewer looks at how little you keep, and whether you try the full bench unasked.

## The whole solution

[[code-tabs]]
