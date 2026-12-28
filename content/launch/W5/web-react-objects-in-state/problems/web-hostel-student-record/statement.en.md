The hostel office changes a student's record as a draft first, and the saved record stands beside it. So far nobody can type into it. **Make the component `StudentRecord` in `student-record.jsx` work.** The other files are fixed. Keep the ids `letter` and `saved`, the labels and the names of the buttons.

- **The draft.** It starts equal to the record in `student.js`. The fields Room, Guardian, Phone, City and PIN code show the draft, and each change goes into the draft at once. All that you did not change stays as it was. The ready component `Field` calls `onText` with the new text.
- `#letter` always says where letters go for the draft, in the form that `letterTo` gives.
- **The saved record.** The card `#saved` shows the student, the room, the phone and `letterTo` for the saved record. Typing never changes this card.
- **Save** makes the draft the saved record. After that, the card again waits for the next Save.
- **Put back** makes the draft equal to the record that was saved last. If nothing has been saved yet, that is the one from `student.js`.

**Example.** Write `Pune` for City and `411004` for PIN code. `#letter` says `Meena Patil, 14 Canal Road, Pune 411004`. The card still says `Meena Patil, 14 Canal Road, Nashik 422001`.
