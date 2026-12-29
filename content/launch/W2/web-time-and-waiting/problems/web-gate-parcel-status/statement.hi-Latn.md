**`script.js` poora karo** taaki parcel page hamesha bataye kya chal raha hai.

Read-only `gate.js` `findParcel(roomNo)` deta hai: **promise** jo `{ from, shelf }` par resolve, ya parcel na ho to `null`. Register na khule to reject.

Form send par `#room` ka room (bahar ke spaces bina) poochho aur `#status` sahi rakho:

| Kab | `#status`, room `214` |
|---|---|
| waiting | `Looking for room 214…` |
| parcel | `Room 214: a parcel from Kanpur is on shelf C` |
| `null` | `No parcel for room 214` |
| rejected | `The gate did not answer for room 214` |

- Wait ke waqt `#find` **disabled**. **Har** jawab ke baad chalu, fail par bhi.
- `#again` (Try again) sirf fail ke baad; agla sawaal shuru hote hi chhupe.
- **Try again** **fail hue room** ko poochhe, chahe ab kuch aur type ho.

**4 seconds later** button (`time.js`, read-only) ghadi aage badhata hai.

**Example.** Room `305` pehli baar fail. **Try again**, 3 seconds baad `#status` `Room 305: a parcel from Shimla is on shelf F`.
