## Idea

Jawab ka roop caller tay karta hai, par sirf us frame ke andar jo server banata hai. Wo **allowed** fields ki list me se chunta hai, aur server use agle page ka bana-banaya address deta hai. Jo app aise address follow karta hai, use kabhi jaanna nahi padta ki hamare pages kaise gine jaate hain, isliye hum ye baad me badal sakte hain aur app nahi tootega.

## Ek-ek kadam

**1. Public fields ki ek hi list.** Wo teen kaam karti hai: default, test, aur error me `allowed`.

```js
const PUBLIC_FIELDS = ["id", "title", "author", "price"];
fields.every((field) => PUBLIC_FIELDS.includes(field));
```

`"".split(",")` ek khaali naam deta hai, aur khaali naam list me nahi hai. Isliye `fields=` aur `id,,title` bina kisi alag niyam ke mana ho jaate hain.

**2. Har item ko allowed naamon se banao**, secret cheezein delete karke nahi. Agle saal koi store me `sellerAddress` jod de, to allowed naamon ki list tab bhi tikti hai; mana kiye naamon ki list leak karti hai.

**3. Query me ek hi cheez badlo.** Poori query copy karo aur copy me naya `page` daalo:

```js
new URLSearchParams({ ...req.query, page: 3 })
```

Jo naam object me pehle se hai, uski jagah wahi rehti hai, aur naya naam aakhir me jaata hai. Baaki sab rehta hai, wo bhi jo hum nahi jaante, jaise app ke apne statistics ka koi nishaan.

**4. Address ek tool ko likhne do.** Express query ko decode kar chuka hai: `C%2B%2B` ab `C++` hai. Use waise hi address me chipka do to har `+` space padha jaata hai, aur page 2 par page 1 se alag kitabein aati hain. Title ka `&` to search ko do hisson me kaat dega. `URLSearchParams` dono ko encode karta hai.

**5. Header tabhi bhejo jab raasta ho.** `res.links({ prev, next })` `rel` wala roop khud likhta hai.

## Aam galtiyan

- **Test ke liye `field in book`.** Seller ka phone bhi kitab ka ek field hai.
- **"Page bhara hai, to aage aur hoga."** Jab bhi aakhri page poora bhara ho, ye galat hai. `page < pages` poocho.
- **`q`, `page` aur `limit` se nayi query banana.** Agla page achanak phir saare fields ke saath aata hai, aur phone wo load karta hai jo use chahiye hi nahi tha.

Kai public APIs apne pages isi header me dete hain.

## Poora solution

[[code-tabs]]
