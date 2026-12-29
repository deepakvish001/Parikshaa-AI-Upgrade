**`askLabels(lines, names)` likho, jo pooche gaye HTTP headers ki values return kare.** **Header line** me name, `:` aur value hoti hai, jaise `Content-Type: text/html`.

HTTP ke jo rules hum use karte hain:

1. Line ka pehla `:` name ko khatam karta hai. Value mein aur bhi `:` ho sakte hain.
2. Name mein capital aur small letters se farq nahi padta: `Accept` aur `ACCEPT` ek hi name hain. Value mein farq padta hai.
3. Value ke pehle aur baad ke spaces aur tabs uska hissa nahi hain. Wo ek bhi na ho, ek ho ya bahut hon. Value ke **andar** ke spaces aur tabs rehte hain. Value khaali ho sakti hai.
4. Kai lines ka name ek hi ho to unki values jodkar ek bana di jaati hain, lines ke kram mein, beech mein `, ` (comma aur space) ke saath. Khaali value bhi baaki sab ki tarah judti hai.
5. Name `Set-Cookie`, letters chahe kaise bhi mile hon, alag hai: cookie ke andar comma ho sakta hai. Iski values kabhi nahi judtin aur alag alag rehti hain, lines ke kram mein.

**`askLabels(lines, names)` likho.** `lines` header lines ka array hai aur `names` pooche gaye names ka array. Ek array return karo jisme har pooche gaye name ke liye, usi kram mein, ek entry ho. Entry values ka array hai: kisi line ka wo name na ho to khaali, aam name ke liye ek judi hui value, aur `Set-Cookie` ke liye saari values ek ke baad ek.

Function ke aas paas ka program input padhta hai aur print karta hai.
