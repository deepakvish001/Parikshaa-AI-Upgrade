**Change `pledge-page.tsx`**, where neighbours pledge hours for a lake clean-up, so that a pledge shows at once. Now it is seen only after the answer, and a failed one is lost. Keep the labels, the classes `pledge`, `who` and `hours`, and the id `total`.

- **At once.** Pressing **Pledge** puts the pledge at the end of the list and empties both fields. Until its answer comes, the row also has the class `sending` and the text `being sent`.
- **Total** counts saved pledges only: `Total: 6 hours`.
- **Saved.** Class and text go. Rows always stand in the order in which they were pledged, not in that of the answers.
- **Failed.** The row leaves the list, and an element with `role="alert"` says `Farida's pledge was not saved.`
  - If **both** fields are empty, name and hours go back into them.
  - If not, the fields stay as they are, and the message has a button **Send again**: it sends the pledge as a new one and the message goes.
- **Pledge** takes away older messages without a button.
- Several pledges can be on the way. Each answer shows as soon as it comes and changes its own pledge only, even if two names are the same.

Submit does not pass with a type error.

**Example.** Farida pledges `3`: the row is there, the total is still `6 hours`. Save it: `Total: 9 hours`.
