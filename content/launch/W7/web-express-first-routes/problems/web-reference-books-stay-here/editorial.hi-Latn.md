## Idea

`res.json` jawab bhejta hai, par aapka **function khatam nahi karta**. Agli line aise chalti hai jaise kuch hua hi nahi. Isliye mana karte waqt do kaam karne hote hain: jawab dena, aur nikal jaana. Nikalna `return` ka kaam hai.

## Ek-ek kadam

**1. Starter kya karta hai.** Koi atlas maangta hai. `403` chala jaata hai, aur maangne wale ko sahi inkaar dikhta hai. Phir function aage chalta hai: ek copy kam, `lent` me ek book zyada. Sirf aakhri line fail hoti hai, kyunki jawab ja chuka hai. Express us error ko pakad kar log me likhta hai, aur server chalta rehta hai. Isliye maangne wale ko kuch pata nahi chalta. Pata log aur shaam ki ginti se chalta hai.

**2. Jawab do aur niklo.** Inkaar ke aage `return` lagao, aur ye **har** inkaar ke liye karo:

```js
if (book.reference) {
  return res.status(403).json({ error: "Reference books stay here" });
}
```

Route jo value return karta hai, Express use kahin nahi bhejta. `return` yahan sirf rukne ke liye hai, aur do lines me `res.status(403).json(...); return;` bhi wahi karta hai.

**3. Naye route ki bhi wahi shakal.** Pehle na kehne ki har wajah, phir badlaav, phir achha jawab:

```js
app.post("/give-back/godan", (req, res) => {
  if (lent === 0) {
    return res.status(409).json({ error: "No copy is out" });
  }
  godan.copies += 1;
  lent -= 1;
  res.json({ title: godan.title, copies: godan.copies });
});
```

Upar se padho to aakhri `if` ke neeche sab kuch allowed hai. `else` bhi chalta hai, par teen wajah hon to code teen kadam daayein khisak jaata hai.

## Aam galtiyan

- **Sirf wahi case theek karna jiski shikayat aayi.** Atlas ab sahi hai, par Godan maangne wala teesra insaan shelf par -1 copies kar deta hai.
- **Aakhri jawab ke aas-paas `if (!res.headersSent)`.** Log se error gayab, par book ab bhi bahar gini jaati hai. Message chup hua hai, galti theek nahi hui.
- **Chhote helper ke andar `return`.** Wo sirf helper se nikalta hai. Jis route ne use bulaya wo aage chalta rehta hai.

## Poora solution

[[code-tabs]]
