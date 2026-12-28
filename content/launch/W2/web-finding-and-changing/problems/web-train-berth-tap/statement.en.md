Harish picks one berth for the night by tapping on a drawing of the coach. **Write the function `onTap(spot)` in `script.js`**.

`page.js` calls it at each tap. `spot` is the smallest element under the finger. It may be a berth, or its number, its word, the little bed, a line inside the bed. It may also be the floor or the title of a bay.

Each berth has the class `berth`, `data-number` and `data-kind`. It stands inside a `.bay`, and each bay has its own `.bay-title`.

**A tap on no berth** changes nothing.

**A tap on a berth with the class `booked`:** `#message` says `Berth 4 is taken`. Nothing else changes.

**A tap on any other berth in the bay with the class `ladies`:** `#message` says `Berth 17 is kept for ladies`. Nothing else changes.

**A tap on a free berth:**

- This berth gets the class `mine`. Only one berth may have it, so the one before loses it.
- `#ticket` says number, kind and title of the bay: `Berth 12, Lower, Bay 2`.
- `#message` is empty.

A second tap on the chosen berth keeps it.

**Example.** A tap on the word `Lower` of berth 12 marks the whole berth. After that, a tap on berth 4 shows only the message: the mark and the ticket stay.
