Gopal Mithai Ghar shows its offers in a small box. **Write `script.js`** so that `#offer-box` opens and closes as people expect.

**The button `Today's offer`** (`#offer-button`) opens the box, and closes it when it is open. An open box has no `hidden`, and the button has `aria-expanded="true"`. A closed box has `hidden`, and the button has `aria-expanded="false"`.

**While the box is open**

- A click anywhere outside the box closes it.
- A click inside leaves it open, on the text and on the button `Next offer` too.
- The key `Escape` closes it and puts the focus on `Today's offer`, wherever the focus was.

While the box is closed, `Escape` changes nothing, not even the focus.

**Two locked files** are on the page too. Read them first:

- `offer-card.js` fills the box. At a click on `Next offer` it throws away everything in the box, that button too, draws the next offer, and puts the focus on the new `Next offer`.
- `visits.js` counts all clicks on the page in the line `#visits`. With your script it must still count every one.

**Example.** Click `Today's offer`: the box says `Kaju katli`. Click `Next offer`: it says `Motichoor laddu` and is still open. Click the shop's name: the box is closed, and `#visits` says `Clicks on this page: 3`.
