## Idea

Page par kuch badalne ke liye script hamesha do kaam karti hai: element ko **dhoondhti** hai, aur phir use **badalti** hai. Yahan tum yahi teen baar karte ho.

## Kadam-kadam

**1. Dhoondho.** `document` poora page hai. `document.querySelector` ek selector leta hai, bilkul CSS jaisa likha hua, aur pehla element deta hai jo us par fit ho:

```js
const time = document.querySelector("#time");
```

Ab `time` khud wo element hai, uski copy nahi. Is par jo karoge wo page par hoga. Kuch na mile to `null` aata hai, aur agli line error dekar ruk jaati hai. Isliye pehle spelling aur `#` dekho.

**2. Badlo.** `textContent` element ke andar ka text hai. Use nayi value do, purana text chala jaata hai:

```js
time.textContent = train.time;
```

**3. Dohrao.** `#train-name` aur `#platform` ke saath bhi yahi karo. Jo platform pata nahi, uske liye alag code nahi chahiye: `train.platform` `""` hai, aur element me `""` daalne se wo khaali ho jaata hai.

Button ka intezaar tumhe khud nahi karna. `page.js` agli train ke saath `showTrain` ko bulata hai, aur tumhari lines phir chalti hain.

## Aam galtiyan

- **`#time` ki jagah `.time`.** Dot class dhoondhta hai. Station ki ghadi ki class `time` hai, isliye ghadi badal jaati hai aur board nahi.
- **`=` ki jagah `+=`.** Pehli train sahi dikhti hai. Doosri usse jud jaati hai: `14:2014:45`.
- **Element nahi, text rakhna.** `let time = document.querySelector("#time").textContent` text ko variable me copy karta hai. Us variable ko badalne se page par kuch nahi hota.
- **Aakhri line ke aas-paas `if (train.platform)`.** Bina platform wali train par kuch likha hi nahi jaata, isliye pichhli train ka platform reh jaata hai. Log galat jagah pahunch jaayenge.

## Poora solution

[[code-tabs]]
