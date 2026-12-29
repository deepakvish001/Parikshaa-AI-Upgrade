**Write the function `onTap(spot)` in `script.js`** so that a tap on the coach drawing picks a berth.

`page.js` calls it at each tap. `spot` is the smallest element under the finger: a berth, or its number, word, little bed or a line in the bed; or the floor or the title of a bay.

Each berth has class `berth`, `data-number` and `data-kind`. It stands inside a `.bay`, and each bay has its own `.bay-title`.

**A tap on no berth** changes nothing.

**A tap on a berth with class `booked`:** `#message` says `Berth 4 is taken`. Nothing else changes.

**A tap on any other berth in the bay with class `ladies`:** `#message` says `Berth 17 is kept for ladies`. Nothing else changes.

**A tap on a free berth:**

- This berth gets class `mine`. Only one berth may have it, so the one before loses it.
- `#ticket` says number, kind and bay title: `Berth 12, Lower, Bay 2`.
- `#message` is empty.

A second tap on the chosen berth keeps it.

**Example.** A tap on the word `Lower` of berth 12 marks the whole berth. Then a tap on berth 4 shows only the message: mark and ticket stay.
