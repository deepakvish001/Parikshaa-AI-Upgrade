After dinner the hostel sits on the terrace and asks riddles. Each riddle has a paper flap over its answer, but the flap is stuck. **Make the component `Riddle` in `riddle.jsx` work.** It gets `question` and `answer`. The other files are fixed. Keep the id `flap` and the class `riddle`.

- At the start the flap is closed: `#flap` says `Think first`, and the button says `Show answer`.
- A click on the button opens the flap: `#flap` holds the answer and nothing else, and the button now says `Hide answer`.
- The next click closes it: `Think first` and `Show answer` are back.

This goes on for as many clicks as people like. The button also works from the keyboard, with Enter and with Space.

While the flap is closed, the answer stands nowhere on the page.

**Next riddle** is ready in `main.jsx`. It brings a new riddle with its own answer, and its flap starts closed.

**Example.** The first riddle is about something that drinks water all day. Click `Show answer`: the flap says `A clay pot` and the button says `Hide answer`. Click again: the flap says `Think first`.
