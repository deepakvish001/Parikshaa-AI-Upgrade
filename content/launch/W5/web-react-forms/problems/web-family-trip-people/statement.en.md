**Make `PeopleGroup` work in `people-group.jsx`**: a list of people with rows to add and remove. The page shows it twice, train and bus, but each has one person and dead labels. The other files are fixed. Keep the classes, the texts and the names of the buttons.

- Each group starts with one empty person. **Add a person** puts another at the end.
- Each person is a group named `Person 1`, `Person 2` and so on, with a text field **Name** and a number field **Age**.
- **Each label belongs to its own field.** A click on it puts the focus there. No id stands on the page twice.
- **Remove** has the name `Remove person 2`. The others keep what was written, and the numbers close up: person 3 is now person 2.
- The line `.count` says `1 person`, `2 people`, or `Nobody yet`.
- One group never changes the other.
- **Focus.** After Add it is in the Name of the new person. After Remove it is on Add a person in the same group. When the page opens, no field has the focus.

**Example.** By train, write Asha, add Bittu, add Chitra. Remove person 2: Asha and Chitra are left, and the line says `2 people`.
