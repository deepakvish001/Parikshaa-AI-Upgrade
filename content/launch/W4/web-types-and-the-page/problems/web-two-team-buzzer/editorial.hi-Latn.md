## Idea

`removeEventListener` ek function hataata hai: theek wahi jo joda gaya tha. Ek jaise text wale do arrow functions phir bhi do alag functions hain. Isliye listener ko variable me rakho, aur dono calls ko wahi naam do. Saath me ek aur fayda milta hai: ek hi function ek hi element par ek hi event ke liye do baar jodo, to browser use ek hi baar rakhta hai.

## Kadam dar kadam

**1. Event ka type.** `addEventListener("keydown", …)` ke andar TypeScript event ko khud pehchaanta hai. Jo function alag khada hai use ye madad nahi milti, isliye tum likhte ho:

```ts
const onKey = (event: KeyboardEvent): void => {
  const team = teamOf(event.key.toLowerCase());
  if (team === undefined) return;
```

Saade `Event` me `key` nahi hai: starter ka pehla error yahi hai. Agle errors kehte hain ki `teamOf` ko shayad koi na mile. Keyboard ki zyada tar keys kisi team ki nahi hain, isliye function wahin se nikal jaata hai, aur buzzers khule rehte hain.

**2. Pehla press band karta hai.** `onKey` pehle khud ko hataata hai, uske baad hi point deta hai. Doosre press ko koi sunne wala nahi milta.

**3. Start aur Stop.** Start `onKey` jodta hai, Stop use hataata hai. Jo hai hi nahi use hataana allowed hai aur usse kuch nahi hota, isliye jeet ke baad Stop ko kuch poochhna nahi padta.

`let open = false`, jise listener padhta hai, wo bhi sahi jawab hai. Tab ek listener hamesha rehta hai aur use har key par poochhna padta hai.

## Aam galtiyan

- **`removeEventListener` me naya arrow.** Build hota hai, chalta hai, aur kuch nahi hataata. Stop ke baad bhi keys ginti hain.
- **Start ke andar bana function.** Har Start ek aur bana deta hai. Do click, aur ek press do points deta hai.
- **`event.key` ko waisa hi milana.** Caps Lock on ho to wo `A` hai.
- **`event as KeyboardEvent`.** Ab ye function `click` ko bhi diya ja sakta hai, aur wahan `key` `undefined` hoga.

## Poora solution

[[code-tabs]]
