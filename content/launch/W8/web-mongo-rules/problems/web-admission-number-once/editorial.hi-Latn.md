## Idea

Har computer se save hone wale har student ko sirf ek jagah dekhti hai: database. Isliye rule wahin hona chahiye. Kisi field par **unique index** ho to database usi value wala doosra document lene se mana kar deta hai, chahe use koi bhi bheje aur dono kitne bhi paas paas aayein.

[[code-tabs]]

`createIndex` har start par chal sakta hai. Wahi index pehle se hai to kuch nahi hota. Agar collection me koi value pehle se do baar hoti, to index ban hi nahi paata, aur error turant dikh jaata.

## Error ko padhna

Jis insert ko mana kiya gaya wo `code` 11000 wala error throw karta hai. Uska `keyPattern` usi index ki key hai jisne mana kiya, jaise `{ phone: 1 }`, isliye field ka naam wahin se padha ja sakta hai. Use message me se kaatne ki zaroorat nahi.

Baaki har code `throw err` se aage jaata hai. Bina naam wala student ek doosra rule todta hai (code 121), aur connection toot jaana to alag hi kahani hai. Sabko "liya hua hai" kah doge to clerk aise doosre student ko dhundhega jo hai hi nahi.

## Aam galtiyan

- **Pehle `findOne` se dekhna, phir insert.** Akele try karo to chalta hai. Jab chhe clerk ek saath save karte hain, to chhe ke chhe dekhte hain, kisi ko kuch nahi milta, aur sab save kar dete hain. Page ko behtar banane ke liye pehle dekh sakte ho, par rule database me hi hona chahiye.
- **Dono fields par ek hi index**, `{ admissionNo: 1, phone: 1 }`. Tab sirf *jodi* unique honi chahiye: wahi number doosre phone ke saath andar aa jaata hai.
- **Jawab me hamesha ek hi field ka naam.** Clerk number theek karta rehta hai, jabki dikkat phone me thi.
