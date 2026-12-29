**Write `script.js`** so that the page works out a whole number of rupees for each friend, while someone is still typing.

The page has the number fields `#bill` (Bill in rupees) and `#friends`, and the lines `#share` and `#extra`.

**When both fields hold a whole number from 1 up:**

- Each friend pays the bill divided by the number of friends, **rounded up** to the next whole rupee. `#share` says `Each pays ₹34` (with your number).
- What comes in may be more than the bill. If so, `#extra` says `₹2 goes to the tip jar`. If it is exactly the bill, `#extra` says `Nothing is left over`.

**Otherwise** (a field is empty, `0`, negative, or not whole like `2.5`):

- `#share` says `Enter the bill and the number of friends`, and `#extra` is empty.

The two lines change with **each key**, without a button and without leaving the field. Nobody wants to send ₹33.33.

**Example.** Bill `100`, friends `3`: each pays ₹34, that makes ₹102, so ₹2 goes to the tip jar.
