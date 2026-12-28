On the morning of the contest, one volunteer writes down every rangoli on Lake Road. The form is drawn, but **Add entry** only loads the page again. **Make the component `EntryForm` in `entry-form.jsx` work.** The other files are fixed.

`EntryForm` gets one prop, `onAdd`. Call it with one object, `{ title, house }`, both as text. The page then puts the entry on the list and gives it the next place.

What the form must do:

- **Add entry** adds what is in the two fields. So does **Enter** in either field.
- The page never loads again and never leaves, also when nothing is added.
- Spaces at the start and the end of both texts are cut off.
- When Rangoli name or House number is empty or only spaces, nothing is added. What was typed in the fields stays.
- After an entry both fields are empty and the caret is in **Rangoli name**, ready for the next one.

Keep the labels, the names of the fields and the button's text.

**Example.** Type `Peacock` and `12`, then click Add entry: the list says `Place 1: "Peacock" (house 12)` and the count says `Entries: 1`.
