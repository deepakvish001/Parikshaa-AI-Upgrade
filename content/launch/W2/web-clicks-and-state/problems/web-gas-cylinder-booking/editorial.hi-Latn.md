## Idea

Click aur jawab ke beech ek samay hota hai jisme kuch bhi ho sakta hai: doosra click, kisi aur card par click, ya "nahi" wala jawab. Page ko sirf "booked" aur "not booked" pata ho to is samay ke liye uske paas koi shabd nahi. Wo shabd use do. Har card **chaar me se ek state** me hai, aur state do baatein tay karti hai: card kaisa dikhe, aur click gina jaaye ya nahi.

## Kadam-kadam

**1. Har card ki ek state.** Loop ke andar har card ko apna variable milta hai, isliye cards ek doosre ko nahi chhedte:

```js
for (const card of cards) {
  let state = "ready";
}
```

**2. Ek hi function use badalta hai.** Wo state likhta hai aur usse jo bhi nikalta hai wo sab. Koi aur line card ko nahi chhooti:

```js
function show(next, text) {
  state = next;
  card.dataset.state = state;
  line.textContent = text;
  button.textContent = LABELS[state];
  button.setAttribute("aria-disabled", String(state === "sending" || state === "booked"));
}
```

**3. Sabse pehle darwaza.** Click kuch bhi karne se pehle state se poochhta hai:

```js
if (state === "sending" || state === "booked") return;
show("sending", "Waiting for the agency");
```

Request nikalne se **pehle** hi state `sending` hai. Doosra click, kitna bhi tez ho, pehle ke poora hone ke baad chalta hai, aur use darwaza band milta hai.

**4. Jawab baad me aata hai.** Tum `sendBooking` ko ek function dete ho aur wo turant laut aata hai. Tumhara function tab chalta hai jab agency jawab deti hai, aur `show` ko `booked` ya `failed` ke saath bulata hai. Use apna `card` tab bhi pata hai, kyunki wo loop ke usi chakkar me bana tha. `failed` darwaze par nahi rukta, isliye dobara koshish ke liye alag code nahi chahiye.

## `disabled` kyun nahi?

Disabled button bhi click rokta hai, par keyboard wale insaan ka focus beech kaam me hat jaata hai. `aria-disabled` screen reader ko wahi baat batata hai aur focus wahin rehne deta hai. Par ye sirf ek shabd hai: ye rokta **kuch nahi**. Rokna tumhare code ke darwaze ka kaam hai.

## Aam galtiyan

- **Sirf `aria-disabled` lagana.** Button band dikhta hai, aur double click phir bhi do requests bhejta hai.
- **Sab cards ka ek variable.** Home kitchen ke intezaar me tea stall book nahi kar sakta.
- **Sirf `ready` ko andar aane dena.** Fail hone ke baad `Try again` kaam nahi karta.

## Poora solution

[[code-tabs]]
