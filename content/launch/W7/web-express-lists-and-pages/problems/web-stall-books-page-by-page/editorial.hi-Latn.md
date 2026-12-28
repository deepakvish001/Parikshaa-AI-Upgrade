## Idea

Page ek list me se kaata hua tukda hai, aur kaatne ke liye do number chahiye: **kitni kitabein chhodni hain, aur kitni leni hain**. Caller seedhe ye nahi bhejta. Wo page number bhejta hai, aur server usse nikaalta hai ki kitna chhodna hai. Jawab ka baaki hissa use batata hai ki wo kahan hai, taaki screen bina dobara pooche "page 3 of 3" dikha sake.

## Ek-ek kadam

**1. Padho, default ke saath.** Address me jo aata hai wo hamesha text hota hai. `Number(req.query.page ?? 1)` kuch na bheja ho to `1` leta hai, warna text ko number banata hai. Isliye jawab me `3` hota hai, `"3"` nahi.

**2. Upar ki had rakho.** `Math.min(asked, 20)` 7 ko 7 rehne deta hai aur 50 ko 20 banata hai. Had na ho to `limit=1000000` wala ek caller server se sab kuch padhwa aur bhijwa leta hai. Ye baaki har hisaab se **pehle** karo: chhodna, kaatna aur `pages`, teeno ek hi limit se chalein, warna page ek doosre par chadhte hain ya beech me kitabein chhoot jaati hain.

**3. Kaato.** Page 1 kuch nahi chhodta, page 2 ek poora page chhodta hai:

```js
const start = (page - 1) * limit;
books.slice(start, start + limit);
```

List ke ant par `slice` naram hai. Aakhri kitab ke baad wo chhoti ya khaali list deta hai, error kabhi nahi, isliye aakhri ke baad wale page ke liye koi `if` nahi chahiye.

**4. Page gino.** 12 kitabein 5 se divide karo to 2.4, aur us 0.4 ko bhi ek page chahiye: `Math.ceil` se **upar** round karo. 0 kitabon par ye 0 deta hai.

## Aam galtiyan

- **`Math.floor(total / limit) + 1`.** 12 kitabein aur 5 ke liye sahi, par 12 kitabein aur 4 ke liye 4 page bante hain, aur aakhri khaali hota hai.
- **Khaali page par 404.** Address sahi hai, bas abhi us par kuch nahi. Jo app list khaali hone tak load karta hai, wo khush buyer ko error dikha dega.
- **`total: items.length`.** Ye is page ka size hai. `total` poore stall ka hai.

Kaam par list database me hoti hai, aur yahi do number query me "skip" aur "limit" ban kar jaate hain; ginti doosri query hoti hai.

## Poora solution

[[code-tabs]]
