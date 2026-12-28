At the gate of a book fair one volunteer makes a pass for each visitor. The queue is long, so the form must be ready again at once. **Make the component `PassDesk` work in `pass-desk.jsx`.** The other files are fixed. Keep the labels and the ids `passes` and `count`.

- **First values.** Visitor is empty, City is `Nagpur`, Day is `Saturday`. All three can be changed.
- **Make the pass** adds one pass at the end of the list `#passes`: an `li` with the class `pass` and a text such as `Asha, Nagpur, Saturday`. **Enter** in a text field does the same as the button.
- The page must not load again when the form is sent.
- **Ready for the next one.** After each pass the three fields are back at their first values, and the focus is in the field Visitor.
- Visitor is `required`, as the starter has it: with an empty name no pass is made.
- **Reset** puts the fields back to their first values. The passes stay.
- `#count` says `No passes yet`, `1 pass`, `2 passes` and so on.

**Example.** Type `Asha` as the visitor and press **Make the pass**. The list shows `Asha, Nagpur, Saturday`, the count says `1 pass`, and you can type the next name straight away.
