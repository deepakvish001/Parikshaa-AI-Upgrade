In this repair shop each phone is a card in one of four lists. Nothing moves yet. **Make the board work in `board.tsx`, `job-card.tsx` and `moves.ts`** (this one is empty, use it if you like). The other files are fixed. Keep the markup, ids, classes and button names. There is no dragging by mouse.

**Moving by the handle**

- Space, Enter or a click picks the phone up; the same again puts it down. While held, its card also has the class `held`, and its handle `aria-pressed="true"`, else `"false"`.
- A held phone stands where it would land, and the counts follow.
- ArrowUp and ArrowDown move it one place. ArrowLeft and ArrowRight move it to the nearest list on that side with room. It keeps its present place number, or comes last if that list is too short. With nowhere to go, nothing happens.
- Escape puts it back where it was picked up.
- While a phone is held, every other button and field is `disabled`.
- The focus stays on its handle throughout, and afterwards.

**The buttons**

- **Send on** puts a phone last in the next list with room and focuses its handle.
- **Undo** takes back one move at a time, the last first: the phone returns to the list and place it had. Picking up to putting down is one move, or none if it is in its old place again. Send on is one too.
- Undo keeps the focus. With no move left it is `disabled`, and that phone's handle gets the focus.
- **Add job** puts a phone last in Received, without spaces around the name, then empties and focuses the field. Without a name, `#form-error` says `Write a name first`. Names may repeat. Adding is no move: Undo leaves that phone there.

**What `#line` says**

- After an arrow: `Asha's phone: On the bench, place 1 of 3`, if the list now has 3 phones.
- Else this comes first: `Picked up. Asha's phone: …`, `Put down.` (also for Send on), `Put back.`, `Undone.` or `Added.`

Submit does not pass with a type error.

**Example.** Pick up Meena's phone, press ArrowRight, ArrowUp, Space: `Put down. Meena's phone: On the bench, place 2 of 3`. The bench is full now: ArrowRight takes Joseph's phone from Received to Waiting for a part.
