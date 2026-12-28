The hostel's gate keeps a register of parcels. Asking it takes a moment, and sometimes it does not open. **Finish `script.js`** so that the page always says what is happening.

The read-only `gate.js` gives you `findParcel(roomNo)`. It returns a **promise**, which resolves to `{ from, shelf }`, or to `null` when there is no parcel. When the register does not open, it rejects.

When the form is sent, ask for the room in `#room` (without spaces at its ends) and keep `#status` right:

| When | `#status` says, for room `214` |
|---|---|
| waiting | `Looking for room 214…` |
| a parcel | `Room 214: a parcel from Kanpur is on shelf C` |
| `null` | `No parcel for room 214` |
| rejected | `The gate did not answer for room 214` |

- While the page waits, the button `#find` is **disabled**. It works again after **every** answer, also a failure.
- `#again` (Try again) is seen only after a failure, and hidden as soon as the next question starts.
- **Try again** asks for the **room that failed**, even if something else has been typed since.

**Example.** Room `305` fails the first time. Press **Try again**, and 1.5 seconds later `#status` says `Room 305: a parcel from Shimla is on shelf F`.
