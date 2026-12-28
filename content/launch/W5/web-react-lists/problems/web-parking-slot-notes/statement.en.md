The guard of a housing society writes notes about the parking slots. Now all the slots share one form: open one and all open, write in one and you write in all. **Change `parking.jsx` and `slot-row.jsx`** so that every slot has its own. The other files are fixed. Keep the labels, the classes and the id `count`.

- **Note** opens and closes the form of its own slot. Several can be open at once, each with its own words.
- **Closing** a form keeps its words: they are there when it opens again.
- **Save**, or Enter in the field, shows the words in that row, with the class `note`. The form stays open. An empty field leaves no note.
- **By slot** and **By flat** put the rows in order, smallest number first. **Register** gives the order in `slots.js` again.
- **Take out** removes the row.
- **After sorting or taking out**, every other slot still has its own open form, half-written words and note.

**Example.** Press Note for slots 5 and 3. Write `Guest till 6` for slot 5 and `Oil on the floor` for slot 3, and save slot 3. Only slot 3 has a note; `Guest till 6` still waits in its form. **By slot** then gives 3, 5, 7, 9, 12.
