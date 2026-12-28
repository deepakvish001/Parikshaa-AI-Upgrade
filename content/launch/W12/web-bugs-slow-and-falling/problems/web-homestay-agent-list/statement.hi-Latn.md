Deodar House, Binsar ke Harish Joshi agents ki guests wali lists is page me paste karte hain:

> Zyada lists theek jaati hain. Kuch me pahiya ghoomta rehta hai. Pichhle hafte ek list me Alok Sah "Rhododendron" me the. Aisa room hai hi nahi.
>
> Shukravar ko ek list me Neha Tamta 31/10/2026 ko thi, aur **poori site hi chali gayi**, meri patni ke liye bhi, jab tak bhatije ne use dobara chalu nahi kiya.

**App ko kaise chalna chahiye**

- `POST /api/lists` `{"agent", "rows"}` leta hai. Ek row `{"guest", "room", "from", "nights"}` hai. Agent ka naam ya rows na hon: `400`.
- Baaki har list ko, khaali ko bhi, `200` aur `{"added": 1, "refused": [{"row": 2, "why": "No such room"}]}` milta hai. Rows 1 se gini jaati hain, mana ki hui list ke kram me hoti hain.
- `why` hai `No guest name`, `The nights are not right` (1 se 30 tak poora number), `No such room` ya `The date is not right` (`from` calendar ka din hai, `2026-10-31` ki tarah likha).
- Sahi rows book me jaati hain, baaki chahe jaisi hon. `GET /api/bookings` book dikhata hai.

`Deodar`, `Burans` aur `Attic` room ke prakaar hain, har ek kaafi. Fixed files: `rooms.js`, data, style sheet.

**Wajah dhundho aur use theek karo; baaki har jawab waisa hi rehna chahiye.**
