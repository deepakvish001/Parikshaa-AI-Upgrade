Every booth on the craft fair's page is drawn by one part, `Booth`. The page, `fair.jsx`, gives it a `name` and puts anything inside it: a line, a list, a field, a small counter. Right now the name is drawn and the content is lost. **Write `Booth` in `booth.jsx`.** The other files are fixed.

- **The frame.** Keep the class `booth` with its `h2`, and in it the button with the booth's name. Below it, in `booth-body`, stands what the page gave.
- **The button folds.** It hides the content of its own booth and shows it again. Every booth is open at first, and the others do not move.
- The button has `aria-expanded`, `true` while the booth is open and `false` while it is folded.
- **Nothing is forgotten.** What was typed or counted inside a booth is still there after it was folded.
- **A booth given nothing** says `Nothing on show yet`. It folds like the others. The class `empty` gives this text its look.

**Example.** Write `Meera` in the field Name on the plate. Press Name plates: the field goes out of sight. Press it again: the field is back and still says `Meera`.
