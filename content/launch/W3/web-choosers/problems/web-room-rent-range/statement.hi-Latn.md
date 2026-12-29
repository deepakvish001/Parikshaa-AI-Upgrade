**Rent filter ke liye `script.js` likho.** Ek track par do sliders `#low` aur `#high`, saade `<input type="range">`, ₹3,000 se ₹15,000, ₹500 steps. HTML, CSS, `rooms.js` pakke.

**Dono sire**

- Beech me hamesha kam se kam ₹1,000. Zyada khiskaya sira doosre se ₹1,000 pehle ruke. Doosra khud kabhi na hile.
- Pointer aur keys (arrows, `Home`, `End`) dono par.

**Page kya dikhaye**, shuru me aur har movement par, slider pakde hue bhi:

- `#range`: `₹5,000 to ₹9,000 a month`.
- `#year`: 12 mahine ka, Indian commas: `₹60,000 to ₹1,08,000 for a year`.
- `#rooms`: dono siron ke beech (dono shaamil) rent wale rooms, `rooms.js` order. `roomCard(room)` `<li>` deta hai.
- `#count`: `6 rooms`, `1 room`, ya `No room in this range`.
- Rangeen bar: `#track` par `--from`, `--to`, har sire ki jagah: ₹3,000 `0%`, ₹9,000 `50%`, ₹15,000 `100%`.
- Har slider par `aria-valuetext`: uska rent, jaise `₹5,000`.

**Example.** Page ₹5,000 aur ₹9,000 se. Lowest ko ₹12,000 tak kheencho: ₹8,000 par ruke, aur 2 rooms bachein.
