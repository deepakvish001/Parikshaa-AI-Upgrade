Farmers ring Dr Kulkarni about sick crops, and she writes a note during each call. Yesterday she wrote "Yellow leaves" for one farmer, moved on, and the words were standing in the next farmer's note. **Repair the component `CropDesk` in `crop-desk.jsx`.** The other files are fixed. The note form in `visit-note.jsx` keeps its own typing, and it stays that way. Keep the text of the farmers' buttons.

- The first farmer is open at the start.
- **Another farmer, a fresh note.** When she moves to another farmer, the text is empty and the box **Ask for a leaf sample** has no tick. This also holds when she goes back to a farmer she had open before.
- Two farmers may have the same name. They are still two farmers.
- **New soil readings** measures every field again. The line `#field` then shows the newest reading of the open farmer at once.
- New readings do not touch the note she is writing. Pressing the farmer who is already open changes nothing either.

**Example.** Type `Yellow leaves` for Ramesh Patil, Wadgaon, and press Sunita Jadhav, Khed: her note is empty, and the line says `Tomato in Khed, soil moisture 52%`. Press New soil readings: it says `Tomato in Khed, soil moisture 56%`.
