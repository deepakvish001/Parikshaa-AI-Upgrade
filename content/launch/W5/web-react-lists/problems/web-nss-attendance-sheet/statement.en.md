Each morning at the NSS camp someone calls the names and ticks who is there. The rows can be ticked, but the line on top stays at `0 of 8 present`, and both buttons do nothing. **Change `sheet.jsx` and `volunteer-row.jsx`** so that the whole sheet works. The other files are fixed. Keep the texts, the labels, the classes and the id `present`.

- **A tick.** The row then says `Present` in its `.status`. Without a tick it says `Absent`. A second press takes the tick away.
- **The line `#present`** always fits the ticks: `0 of 8 present`, `3 of 8 present`. When everybody is there it says `All 8 present`.
- **Mark all present** ticks every row. Those who were ticked before stay ticked, and pressing it twice changes nothing more.
- **Clear** takes away every tick.
- After both buttons single rows can be ticked and unticked as before.

**Example.** Tick Bilal Khan, Esha Dutta and Gauri Patil: `3 of 8 present`. Take away Esha's tick: `2 of 8 present`. Press Mark all present: `All 8 present`.
