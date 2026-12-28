Ek page college ke paas ke rooms dikhata hai. Ek hi track par do sliders hain: `#low` (Lowest rent) aur `#high` (Highest rent). Dono seedhe `<input type="range">` fields hain, ₹3,000 se ₹15,000 tak, ₹500 ke steps me. **`script.js` likho.** HTML, CSS aur `rooms.js` pakke hain.

**Dono sire**

- Unke beech hamesha kam se kam ₹1,000 ka faasla rehta hai. Jo sira zyada aage le jaaya jaye, wo doosre se ₹1,000 pehle ruk jaata hai. Doosra sira apne aap kabhi nahi hilta.
- Ye pointer ke liye bhi hai aur slider ki keys ke liye bhi: arrows, `Home`, `End`.

**Page kya dikhata hai**, khulte hi aur har movement par, tab bhi jab slider abhi pakda hua ho:

- `#range`: `₹5,000 to ₹9,000 a month`.
- `#year`: wahi 12 mahine ke liye, Indian commas ke saath: `₹60,000 to ₹1,08,000 for a year`.
- `#rooms`: wo rooms jinka rent dono siron ke beech hai, dono sire bhi shaamil, `rooms.js` ke order me. `roomCard(room)` tumhe `<li>` deta hai.
- `#count`: `6 rooms`, `1 room`, ya `No room in this range`.
- Rangeen bar: `#track` par `--from` aur `--to` lagao, yaani track par har sire ki jagah: ₹3,000 `0%` hai, ₹9,000 `50%` hai, ₹15,000 `100%` hai.
- Har slider par `aria-valuetext`: uska rent, jaise `₹5,000`.

**Example.** Page ₹5,000 aur ₹9,000 ke saath khulta hai. Lowest rent ko ₹12,000 tak kheencha: wo ₹8,000 par ruk jaata hai, aur 2 rooms bachte hain.
