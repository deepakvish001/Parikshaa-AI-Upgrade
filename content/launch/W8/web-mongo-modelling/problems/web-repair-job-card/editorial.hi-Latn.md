## Idea

"Kaun-kaun si cheezein hain?" se pehle poocho: **"kya saath me padha jaata hai?"** Counter par jawab chhota hai: har baar poora card. Akeli kharabi koi nahi poochta. Isliye card ek document hai, jisme customer ek object hai aur kharabiyan ek list.

Tables wale database me list ko apna alag table chahiye, aur join tukdon ko phir jodta hai. Document list ko seedhe rakh sakta hai. Yahan `$lookup` bhi jod dega, par wo har baar padhte waqt us kaat ko theek karta hai jiski zaroorat hi nahi thi.

## Ek-ek kadam

**1. Jaise padhna hai, waise likho.** Request ke card ka shape pehle se sahi hai, isliye `insertOne` use seedhe leta hai. Driver diye gaye object me `_id` daal deta hai; `{ ...card }` use ek copy deta hai, aur jawab saaf rehta hai.

**2. Andar poocho.** `{ "customer.phone": phone }` object ke andar dekhta hai. Dot ho to quotes zaroori hain.

**3. Jodna database ka kaam hai.** Do log list padhte hain, dono ek kharabi jodte hain, dono wapas likhte hain: doosri list ko pehli kharabi ka pata hi nahi. Ek hi command me padhne aur likhne ke beech koi gap nahi hota:

```js
cards.findOneAndUpdate({ no }, { $push: { faults: text } }, { returnDocument: "after" });
```

Ye badla hua card bhi lautata hai, isliye doosra chakkar nahi lagta.

## List andar kab sahi hai?

| Kitne? | Example | Kahan |
|---|---|---|
| thode | ek card ki kharabiyan | document ke andar |
| kaafi, kuch sau tak | ek customer ke jobs | har ek ka apna document, jisme customer ka number ho |
| bahut zyada, koi ant nahi | ek meter ki readings | har ek ka apna document, ya har ghante ka ek |

Document zyada se zyada 16 MB ka ho sakta hai, par dikkat usse bahut pehle shuru hoti hai: har baar poora document padha jaata hai. Das kharabiyan theek hain. Customer ka naam har card par copy hota hai, aur ye bhi sahi hai: card batata hai ki **us din** kaun aaya tha.

## Aam galtiyan

- **Har cheez ka alag collection**, tables ki aadat se.
- Poori list ko **padhna, badalna, wapas likhna**.
- Jo field `customer` ke andar hai uske liye **`{ phone }`**: koi error nahi, bas khaali list.

## Poora solution

[[code-tabs]]
