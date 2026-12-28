Friends drink tea, one of them pays, and the others send their share by UPI. Nobody wants to send ₹33.33. **Write `script.js`** so that the page works out a whole number of rupees for each, while someone is still typing.

The page has two number fields, `#bill` (Bill in rupees) and `#friends` (Friends), and two lines for the answer, `#share` and `#extra`.

**When both fields hold a whole number from 1 up:**

- Each friend pays the bill divided by the number of friends, **rounded up** to the next whole rupee. `#share` says `Each pays ₹34` (with your number).
- What comes in may be more than the bill. If it is, `#extra` says `₹2 goes to the tip jar`. If it is exactly the bill, `#extra` says `Nothing is left over`.

**In every other case** (a field is empty, `0`, negative, or not a whole number like `2.5`):

- `#share` says `Enter the bill and the number of friends`, and `#extra` is empty.

The two lines change with **each key**, without a button and without leaving the field. They are right again after every change, in either field.

**Example.** Bill `100`, friends `3`: each pays ₹34, that makes ₹102, so ₹2 goes to the tip jar.
