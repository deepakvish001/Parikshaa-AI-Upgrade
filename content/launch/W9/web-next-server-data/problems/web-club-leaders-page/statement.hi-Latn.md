Club ka app trek leaders ko `/api/leaders` wali API se leta hai, aur wo chalta hai. Home page par bhi wahi leaders dikhne chahiye. Jisne page likha, uske laptop par dikhte the. Asli site par page kabhi nahi khulta: wahan site kisi aur address par chalti hai, aur `localhost:3000` par koi jawab nahi deta.

**Home page ko khulne layak banao**, site kahin bhi chale. Tum `app/page.tsx`, `app/api/leaders/route.ts` aur `lib/leaders.ts` badal sakte ho. Office ka roster `lib/roster.ts` ke `readRoster()` se aata hai, jo taiyaar hai.

- Page par har leader ka ek `<li>` hai, jaise `Tashi Dorje (Upper Kheri), 67 treks`.
- `GET /api/leaders` waise hi jawab deta rahe jaise aaj deta hai: `{"name", "village", "treks"}` ki list.
- Dono ke niyam ek hi hain: jo leader away hai wo list me nahi aata, aur jiske sabse zyada treks hain wo pehle aata hai. Niyam **ek hi jagah** likhe hon, taaki dono kabhi alag na ho sakein.
- Office din me leaders ko away ya wapas likhta rehta hai. Page ki agli visit par wo dikhta hai.
- Leaders us HTML me pehle se hain jo server bhejta hai.
- Phone numbers sirf office ke liye hain. Na page unhe deta hai, na API.
