Desk par Farida Nashik ka camp doosre din par le jaati hai. Form ke upar ki list me ab bhi purana din hai, isliye wo phir se badalti hai. Wo helpline badalti hai, desk ke page par use dekhti hai, aur visitors purane number par hi phone karte rehte hain.

Dono actions sahi save karte hain. Save ke baad jo hota hai wo galat hai. `app/desk/actions.ts` aur `components/camp-list.tsx` theek karo:

- **`moveCamp`**: `components/camp-list.tsx` list ko `unstable_cache` se rakhta hai, home page aur desk ke liye, par rakhe hue jawab par koi tag nahi hai. Badalne ke baad desk naya din **turant** dikhata hai, usi jawab me, page dobara load hue bina. Jis bhi page par list hai, uska agla visitor bhi naya din dekhta hai.
- **`changeHelpline`**: number root layout me hai, isliye wo **har** page ka hissa hai. Badalne ke baad saare pages par naya hota hai, har visitor ke liye.
- Koi action isse zyada nahi karta. `/rules` page me camps nahi hain, aur camp badalne par wo dobara nahi banta. `/api/reads` ise `rules` me ginta hai.

Khaali field se kuch nahi badalta. Wo hissa taiyaar hai. Project bina `cacheComponents` ke chalta hai, jaise aaj ke zyadatar projects.

**Example.** List me `Nashik: 10 January` hai. Farida use `24 January` par le jaati hai, aur list me `Nashik: 24 January` hai. Wo helpline `1800 555 000` karti hai, aur `/`, `/rules` aur `/desk` teeno `Raktdaan Camp, helpline 1800 555 000` se shuru hote hain.
