**`map.ts` me `listen` likho**: chhat ke map par mouse aur keyboard se garden ke plots chunna. Baaki files fixed hain, aur `#said` ka har text `texts.ts` banata hai.

`#map` ke har button me `data-plot` (uska naam), `data-row`, `data-col` aur `data-area` hai. Wo map ke order me hain, row ke baad row. Tank jaise blocks plots nahi hain.

**Chunna**, click, Enter ya Space se:

- Khaali plot chuna jaata hai, chuna hua chhoot jaata hai. `aria-pressed` batata hai kaunsa, aur `#said` `chosenText` dikhata hai, naam map ke order me.
- Ek parivaar ko zyada se zyada `LIMIT` milta hai, kul 12 m². Jo plot nahi samata wo mana hota hai, aur `#said` `tooBigText` dikhata hai.
- `aria-disabled="true"` wale plot par focus aa sakta hai par wo kabhi chuna nahi jaata. `#said` `takenText` dikhata hai.

**Chalna**

- Arrows focus ko us taraf usi row ya column ke **sabse paas wale plot** par le jaate hain, beech ke block ke paar. Koi na ho to focus wahin rehta hai.
- Home aur End row ke pehle aur aakhri plot par jaate hain.
- Ek plot par `tabindex="0"` hai, baaki sab par `-1`. Shuru me wo `A1` hai, phir hamesha wo plot jis par abhi gaye ya click kiya.

**Types sahi baithne chahiye**, aur unhe koi chup nahi karata: `any` nahi, `as` nahi, `@ts-` comment nahi, value ke baad `!` nahi.

**Example.** `A2` par ArrowDown stairs ke paar `C2` par le jaata hai. Wahan Enter `C2: 3 m², 9 m² left.` deta hai.
