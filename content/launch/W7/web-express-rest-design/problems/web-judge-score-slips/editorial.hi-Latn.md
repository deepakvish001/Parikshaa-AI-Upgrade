## Idea

Status caller ko diya gaya number ya grade nahi hai. Wo batata hai ki **ab aage kya karna hai**:

| Status | Judge kya kare |
|---|---|
| `401` | pehle bataye ki wo kaun hai |
| `403` | ruk jaaye: hum jaante hain aap kaun hain, par ye aapka nahi |
| `404` | address dobara dekhe |
| `400` | message ko hi theek kare |
| `422` | message me jo likha hai use theek kare |
| `409` | dekhe ki wahan pehle se kya hai |

Sabse zyada `401` aur `403` aapas me badal jaate hain. `401` par naya token kaam aa sakta hai. `403` par nahi.

## Ek-ek kadam

**1. Kram hi design hai.** Pehle kaun, phir kahan, phir ijaazat hai ya nahi, aur tab jaakar kya likha hai. Jab tak hum kisi ko pehchante nahi, use ye bhi nahi batate ki uski slip me kya galat hai. Express me ye kram ek hi line me dikhta hai:

```js
app.post("/rounds/:id/slips", knownJudge, knownRound, ownEvent, express.json(), (req, res) => { … });
```

**2. Body chauthe number par padhi jaati hai.** Upar `app.use(express.json())` ho to tooti body hamare kisi bhi function se pehle error ban jaati hai, aur anjaan aadmi ko `400` milta hai. Parser bhi baaki middleware jaisa hi hai, isliye wo isi route me, pehle teen ke peeche khada ho sakta hai.

**3. Toota JSON ek error hai, value nahi.** Parser use aage bhejta hai, aur char parameters wala function jawab deta hai. `err.type` me `entity.parse.failed` hota hai.

**4. Padhi ja sakti hai?** `typeof score !== "number"` gayab score, `null` aur `"8.5"`, teeno ko pakad leta hai. Body aayi hi nahi to `req.body` `undefined` hota hai, isliye `req.body?.score` route ko girne se bachata hai.

**5. Niyam ke andar hai?** Hadein round se aati hain. Aadhe point ke liye score ko double karo: wo poora number hona chahiye.

**6. Pehle se ek hai?** Sawaal is judge **aur** is round ka hai, akele round ka nahi.

## Aam galtiyan

- **`if (!score)`** sachche `0` ko gayab score maan leta hai. Jo athlete shuru me hi gir jaaye, use 0 milta hi hai.
- **`Number(req.body.score)`** `"8.5"` ko number bana deta hai, aur `null` ya khaali text ko chupchaap `0`.
- **Har cheez par `400`.** Phir phone ko pata nahi chalta ki "dobara likho" kehna hai ya "aap galat ground par ho".

Jahan hum `422` dete hain, wahan kai teams `400` deti hain. Kaam par dono milte hain. Zaroori ye hai ki ek API hamesha ek hi tareeka rakhe. Standard ye bhi chahta hai ki `401` ke saath `WWW-Authenticate` header jaaye, aur solution use bhejta hai; checks use nahi maangte.

## Poora solution

[[code-tabs]]
