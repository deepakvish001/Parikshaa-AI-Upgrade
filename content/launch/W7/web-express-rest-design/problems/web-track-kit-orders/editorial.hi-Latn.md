## Idea

Jawab na aaye to phone ko pata nahi chalta ki khoya kya: jaata hua order, ya lautta hua jawab. Isliye use dobara bhejna hi padta hai, aur do baar bheja gaya `POST` do order bana deta hai. Ilaaj ye hai ki caller apni **koshish** ko ek naam de. Server us naam ke neeche likh leta hai ki usne kya kiya, aur kaam ek hi baar karta hai.

## Ek-ek kadam

**1. Key kahan rehti hai.** Key ek school ki hoti hai. Do phone `order-one` chun sakte hain, isliye `Map` me jagah dono se milkar banti hai:

```js
const place = JSON.stringify([school, key]);
```

**2. Pehle mana karo.** Key nahi, ya order galat: dono `400` hain, aur dono kuch bhi likhne se pehle aate hain. Isliye key khaali rehti hai aur theek kiya hua order use le sakta hai.

**3. Kya ye wahi order hai?** Key ke saath `item` aur `quantity` rakho aur ek-ek karke milao. Body ka text achha gawaah nahi hai: `{"quantity": 5, "item": "bibs"}` wahi order hai, bas fields ulte kram me hain. Agar farak hai to galti se do order ka ek hi naam ho gaya. `422` do, warna school samjhega ki doosra order bhi aa raha hai.

**4. Intezaar se pehle yaad rakho.** Save hone me 25 ms lagte hain. Key uske baad likhi to beech me doosri request aati hai, use kuch nahi milta, aur wo phir save kar deti hai. Isliye order ka **promise** turant likh lo:

```js
first = { item, quantity, saving: saveOrder({ school, item, quantity }) };
sent.set(place, first);
```

Dekhne aur likhne ke beech koi `await` nahi hai, isliye wahan koi doosri request chal hi nahi sakti. Phir dono requests ek hi promise ka intezaar karti hain aur ek hi order bhejti hain.

**5. Save fail ho jaaye to.** Tab kuch order hua hi nahi. `catch` key ko wapas nikaal deta hai, warna har retry ko wahi purani failure milti rahegi.

## Aam galtiyan

- **Har jawab yaad rakhna, `400` bhi.** School order theek kar deta hai aur phir bhi hamesha purani shikayat sunta hai.
- **Saare schools ke liye ek `Map`, sirf key ke saath.** Ek school ko doosre ka order bata diya jaata hai.
- **Pehle `await saveOrder`, uske baad `sent.set`.** Haath se chalao to sab theek, aur do request saath aate hi galat.

Kaam par keys database me rehti hain, school aur key par ek unique index ke saath, taaki restart ke baad bhi bachein aur kai servers ke liye ek hi rahein. Lagbhag ek din baad unhe hata diya jaata hai. Stripe aur Razorpay jaisi payment services apne callers ko yahi suvidha deti hain. Aur school ka naam login se aata, aise header se nahi jise koi bhi likh de.

## Poora solution

[[code-tabs]]
