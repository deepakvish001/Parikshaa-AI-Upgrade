## Idea

Ab tak list ko phenk kar dobara bana sakte the, kyunki us par sab kuch data se aata tha. Yahan card me kuch aisa hai jo data ko pata nahi. Isliye har card **ek hi baar** banao, use sambhaal kar rakho, aur bas rakhe hue cards ko naye order me lagao.

## Kadam-kadam

**1. Har order number ka ek card.** `Map` se card baad me phir mil jaata hai:

```js
const cards = new Map(ORDERS.map((order) => [order.no, cardOf(order)]));
```

Key har order ki alag honi chahiye. Number alag hai, customer nahi.

**2. Orders chuno.** `filter` naya array deta hai, isliye use sort karne se `ORDERS` nahi badalta. `2026-11-07` jaisi dates text ki tarah sahi sort hoti hain. `7 Nov` aur `2 Dec` nahi.

**3. Cards ko jagah par rakho.**

```js
orders.replaceChildren(...chosenOrders().map((order) => cards.get(order.no)));
```

Yahan koi card banta nahi. Jo element page par pehle se hai, wo bas hilta hai. Jo chhoot gaya wo page se hat jaata hai par `Map` me rehta hai, apne text aur tick ke saath.

Ek aur achha tareeka hai: har key aur tick ko order number ke neeche save karo, aur naye cards me wapas likho.

## Aam galtiyan

- **Har badlaav par naye cards.** Pehle hi sort ke baad saare notes aur ticks gayab.
- **Notes position se rakhe.** Customer se sort karo to doosre card ka note doosre par hi rehta hai. Arjun ka `Chest 38` ab Bhavna ka ho gaya.
- **Customer ko key banana.** Meera Joshi ke dono cards ko wahi note milta hai jo aakhir me type hua.
- **Sirf page wale cards rakhna.** `Only urgent` order 41 ko hata deta hai, aur wo khaali wapas aata hai.

## Poora solution

[[code-tabs]]
