At the mela, people come to the desk with a message, and Kamla reads it out from a pink slip. The form is there, but the slip stays empty. **Make the component `SlipForm` in `slip-form.jsx` work.** The other files are fixed. Keep the labels `Message` and `Place`.

The page keeps the message and the place, and draws the slip. `SlipForm` gets them as props:

- `text` and `place` are what the page has now. **Both fields always show them.**
- `places` is the list for the field `Place`. The options are drawn already.
- `onText` and `onPlace` are functions. Call them with **the new text of the field**, as a string.

What the page must do:

- The slip follows **every key**, also when a letter is deleted. Spaces stay as they are typed.
- A new choice in `Place` stands on the slip at once.
- The buttons `Lost child` and `New slip` are ready and change what the page has. The fields must then show the new message and place, and a person can type on from there.

The slip counts down from 60 letters by itself. An empty message shows `Nothing to read yet`.

**Example.** Type `Red bag found`: the slip says `Red bag found` and `47 letters left`.
