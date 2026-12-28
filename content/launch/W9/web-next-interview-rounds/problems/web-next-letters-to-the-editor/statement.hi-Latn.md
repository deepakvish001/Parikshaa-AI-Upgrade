Nadipur Today ke readers letters ek ke baad ek padhte hain. Abhi har letter bina list wala page hai, isliye har baar wapas jaakar phir se dhoondhte hain.

**`/letters` aur `/letters/[id]` ke liye ek hi desk banao: list, aur uske paas ek cheez.** Khuli files me kaam karo; files jod sakte ho. `lib/letters.ts` me letters hain, aur `components/letters.module.css` me do columns wali class `desk`.

| Address | List ke paas |
|---|---|
| `/letters` | Text `Choose a letter from the list.` |
| `/letters/113` | Letter: title ek `<h2>` me, date, ward, text aur writer |
| `/letters/999`, koi bhi anjaan id | Heading `No such letter`, ek `<h2>` me. Server status 404 deta hai |

Har jagah upar `Letters to the editor` hai, akela `<h1>`. Letter khula ho to browser ke tab me `Who sweeps the ghat steps? | Nadipur Today` dikhta hai.

**List** ek `<nav>` hai jiska naam `Letters` hai. 14 letters me se har ek ka ek `<li>` hai, jisme ek link (uska title) aur writer ka naam hai. Server ke HTML me list hamesha hoti hai. Khule letter ke link par `aria-current="page"` hai, aur kisi doosre link par nahi. Ye click ke baad sahi hai, **Back** aur **Forward** ke baad bhi, aur seedha address kholne par bhi.

**Find a letter** list ke upar wala field hai. Wo letters rehte hain jinke title ya writer ke naam me type kiya hua text ho. Capital aur small letters barabar hain, aage peeche ke spaces nahi gine jaate. Kuch na bache to list `No letter found` kehti hai. Kuch bhi type karo, khula letter khula rehta hai.

**Letter badalne par** list waisi hi rehti hai: type kiya hua text, mile hue letters, aur list ke apne box me scroll ki jagah, **Back** aur **Forward** ke baad bhi. Type kiya hua text address me nahi jaata, aur site kabhi dobara load nahi hoti.

**Screen reader ke liye**, list se letter khulne par focus letter ke `<h2>` par jaata hai.

**Phone par, jo 700 px se patla ho**, dono me se ek dikhta hai:

- `/letters` list dikhata hai, paas wale text ke bina.
- `/letters/113` aur `/letters/999` wo dikhate hain jo list ke paas hota hai, aur uske upar `/letters` ka link `All letters`. List waisi hi wapas aati hai, type kiye hue text ke saath.
- Kuch sideways scroll nahi hota.

700 px se dono dikhte hain, aur `All letters` nahi dikhta.

Example: phone par `savita` type karo. "The river is not a bin" kholo, phir `All letters` dabao. Field me ab bhi `savita` hai, aur uske dono letters wahin hain.
