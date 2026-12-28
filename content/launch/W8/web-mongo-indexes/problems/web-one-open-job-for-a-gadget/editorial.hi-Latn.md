## Idea

Teen zarooratein, aur teeno **index ke options** hain: kuch hi documents ke liye ek niyam, sirf open jobs ki chhoti list, aur codes jo apne aap chale jaayein.

## Ek-ek kadam

**1. Niyam database ka kaam hai.** "Dekho, phir likho" me dono ke beech ek gap hai. Unique index me koi gap nahi: jo doosra aata hai use error **11000** milta hai. Sirf use pakdo, baaki har error aage throw karo.

**2. Sirf open jobs ke liye.** Akele `serial` par `unique` doosri visit hi rok deta. `{ serial, open }` par wo ek open job hone deta hai, par closed bhi bas ek. **Partial index** sirf wo documents rakhta hai jo uske filter me aate hain, aur uska niyam bas unhi ke liye hai:

```js
jobs.createIndex({ serial: 1 }, { unique: true, partialFilterExpression: { open: true } });
```

Job close hote hi uski entry index se nikal jaati hai, aur serial phir se free hai.

**3. List ke liye chhota index.** Isi filter ke saath `{ takenOn: 1 }` me 15 entries hain, 1215 nahi. MongoDB use tabhi leta hai jab query **khud kahe** ki use aur kuch nahi chahiye: `{ open: true }`. `{ open: { $ne: false } }` me wo job bhi ginta jisme field hi nahi hai, aur wo index me nahi hai. Isliye index chhod diya jaata hai.

**4. Codes jo expire hote hain.** TTL index document ko uski field ki date ke itne seconds baad hatata hai. `expiresAt` khud khatam hone ka pal hai, isliye `expireAfterSeconds: 0`. Field `madeOn` hoti to 1800 hota.

**5. Phir bhi time khud dekho.** Sweep har 60 seconds me chalta hai, aur kaam zyada ho to der bhi hoti hai. Wo safai karta hai, shelf ki raksha nahi. Query `expiresAt: { $gt: new Date() }` poochti hai.

## Kab, aur kab nahi

| Zaroorat | Index |
|---|---|
| har phone number ek baar, sabke liye | `unique` |
| kuch hi ke beech ek baar | `unique` aur `partialFilterExpression` |
| purane sessions, codes, logs chale jaayein | TTL, agar ek minute zyada se nuksaan nahi |
| khatam hone par kuch **karna** hai | apna khud ka job, TTL nahi |

Partial filter sirf simple tests leta hai, jaise barabari, `$gt`, `$in` aur `$exists: true`. `$ne` mana hai. Aur jab tak data niyam todta hai, unique index ban nahi sakta: pehle safai karo.

## Aam galtiyan

- **Har error ka matlab 409.** Toota hua connection ye nahi batata ki gadget pehle se yahan hai.
- **Date ko text me rakhna.** TTL sweep use hamesha chhod deta hai.
- **Sweep par bharosa.**

## Poora solution

[[code-tabs]]
