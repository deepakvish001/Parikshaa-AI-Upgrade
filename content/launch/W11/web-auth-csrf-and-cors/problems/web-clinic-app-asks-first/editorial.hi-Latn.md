## Idea

Kuch requests koi bhi page hamesha se doosri site ko bhej sakta tha, jaise seedha sa form. Unhe browser turant bhej deta hai. Usse zyada kuch ho, jaise `PUT`, `DELETE`, JSON body ya `Authorization` header, to wo pehle poochta hai. Is sawaal ko **preflight** kehte hain: ek `OPTIONS` request jo batati hai ki kaunsa method aur kaunse header aane wale hain. Jawab ijaazat de, tabhi asli request nikalti hai.

To do jawab sahi hone chahiye: ek sawaal ka, ek asli request ka.

## Ek-ek kadam

**1. Sabse pehle khade ho.** Middleware `express.json()` aur `loggedIn`, dono se pehle hai. Preflight me token nahi hota, isliye token maangne wala kuch bhi usse pehle nahi aa sakta. Parser ki error ko bhi isi tarah header milte hain, kyunki wo `res` par pehle se lage hain.

**2. Har jawab ke header.** `Vary` hamesha, aur list wale origin ko ijaazat. `401` par ye na ho to app samajh nahi paati ki "dobara login karo" hai ya "network band hai".

```js
if (req.method !== "OPTIONS") return next();
```

**3. Sawaal yahin khatam karo.** Methods, headers aur `Max-Age`, phir `204`. Das minute tak browser ko usi address ke liye dobara poochna nahi padta.

**4. Extra header dikhao.** Doosre origin ka page sirf kuch aam header padh sakta hai, jaise `Content-Type`. `X-Total-Count` aur `Location` ka naam `Access-Control-Expose-Headers` me likhna padta hai.

## Kya ye suraksha hai?

Preflight poochta hai ki **page** bhej sakta hai ya nahi. Ye login ki jagah nahi leta: browser ke bahar ka program kabhi poochta hi nahi. Isliye har asli request par token ab bhi dekha jaata hai.

Aur token app khud jodti hai, isliye koi doosri site browser se use bhijwa nahi sakti. Cookie apne aap saath jaati hai, Bearer token nahi. Isliye is API ko na `Access-Control-Allow-Credentials` chahiye, na nakli form se bachne ka koi intezaam.

## Aam galtiyan

- **Saare header lagao, phir `next()`.** `loggedIn` `401` de deta hai, aur preflight ko 200 se 299 ke beech ka status chahiye.
- **Header sirf `OPTIONS` par.** `PUT` ho jaata hai, par app jawab padh nahi paati aur kehti hai ki fail hua.
- **`Access-Control-Allow-Headers` me `*`.** Isme `Authorization` nahi aata, uska naam likhna padta hai.

Kaam par ye sab `cors` package kar deta hai, agar use sahi jagah lagaya jaaye.

## Poora solution

[[code-tabs]]
