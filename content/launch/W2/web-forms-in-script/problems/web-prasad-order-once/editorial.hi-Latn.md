## Idea

Bhejne aur jawab ke beech page ki apni ek haalat hai: **intezaar**. Ek function use on aur off karta hai, aur wo sirf do jagah bulaya jaata hai: `sendOrder` se theek pehle, aur `done` ke shuru me.

## Kadam-kadam

**1. Button ke liye ek function.**

```js
function setSending(sending) {
  button.disabled = sending;
  button.textContent = sending ? "Sending…" : "Send order";
}
```

**2. Bahar jaane ka ek hi raasta.** Form ka `submit` suno. Click aur Enter dono wahin se guzarte hain. Jab tak form ka send button disabled hai, browser Enter se bhi form nahi bhejta, isliye ye ek line dono ko rokti hai.

**3. Samay ka order samjho.** `sendOrder` turant laut aata hai. Tumhara function aadhe second baad chalta hai:

```js
sendOrder(order, (error, number) => {
  setSending(false);
  // …
});
```

`setSending(false)` `if` se pehle hai, isliye button dono tarah ke jawab ke baad wapas aata hai. Form sirf tab khaali hota hai jab order le liya gaya.

**4. Focus ka dhyan rakho.** Chrome me disabled hote hi button focus kho deta hai. Isliye use wapas rakho: doosri koshish ke liye button par, ya agle order ke liye `Your name` me.

## Aam galtiyan

- **Sirf shabd badalna.** `Sending…` sahi dikhta hai, par double click se `Orders at the counter: 2` ho jaata hai.
- **Enter ka alag handler.** Disabled button clicks rokta hai, par tumhara `keydown` code button se poochta hi nahi. Do baar Enter, do order.
- **Button sirf kaam banne par wapas.** PIN code `194101` ke saath wo hamesha `Sending…` kehta rehta hai.
- **Call ke turant baad `form.reset()`.** Wo jawab se pehle chalta hai. Order lautaya jaaye to insaan sab kuch phir se type karta hai.

Asli site par server ko bhi double order rokna hota hai, kyunki ek page do baar khul sakta hai.

## Poora solution

[[code-tabs]]
