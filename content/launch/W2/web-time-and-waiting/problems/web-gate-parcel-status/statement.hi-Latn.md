Hostel ke gate par parcels ka ek register hai. Wo dheema hai, aur kabhi-kabhi khulta hi nahi. **`script.js` poora karo** taaki page hamesha bataye ki kya chal raha hai.

Read-only `gate.js` tumhe `findParcel(roomNo)` deta hai. Wo ek **promise** lautata hai, jo `{ from, shelf }` par resolve hota hai, ya parcel na ho to `null` par. Register na khule to wo reject hota hai.

Form bheje jaane par `#room` wale room ke liye poochho (siron ke spaces hata kar) aur `#status` ko sahi rakho:

| Kab | `#status` kya kehta hai, room `214` ke liye |
|---|---|
| intezaar | `Looking for room 214…` |
| parcel hai | `Room 214: a parcel from Kanpur is on shelf C` |
| `null` | `No parcel for room 214` |
| reject hua | `The gate did not answer for room 214` |

- Page ke intezaar ke waqt button `#find` **disabled** hota hai. **Har** jawab ke baad wo phir chalta hai, fail hone par bhi.
- `#again` (Try again) sirf fail hone ke baad dikhta hai. Agla sawaal shuru hote hi wo phir chhup jaata hai.
- **Try again** usi **room ke liye poochhta hai jo fail hua**, chahe ab kuch aur type ho.

Button **4 seconds later** (`time.js`, read-only) page ki ghadi aage badhata hai.

**Example.** Room `305` pehli baar fail hota hai. **Try again** dabao, aur 3 seconds baad `#status` kehta hai `Room 305: a parcel from Shimla is on shelf F`.
