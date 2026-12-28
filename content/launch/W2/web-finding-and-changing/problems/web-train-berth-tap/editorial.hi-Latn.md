## Idea

Tap kisi chhoti cheez par padta hai, par sawaal badi cheez ka hai: ye kis berth ka hissa hai? Elements ek doosre ke andar hote hain. Isliye spot se **bahar ki taraf** chalo jab tak berth na mile. Koi na mile to tap kahin aur tha.

## Kadam-kadam

**1. Spot se berth tak.** `closest` yahi chalna karta hai. Wo pehle khud element ko dekhta hai, phir uske aas-paas wale ko, phir agle ko:

```js
const berth = spot.closest(".berth");
if (berth === null) return;
```

Spot kitna bhi andar ho, fark nahi padta. Page ke upar tak kuch fit na ho to `closest` `null` deta hai.

**2. Kya Harish ise le sakta hai?** `matches` element se poochhta hai ki selector us par fit hai ya nahi, aur `true` ya `false` deta hai:

```js
if (berth.matches(".booked")) { … }
if (berth.matches(".ladies .berth")) { … }
```

Doosre selector me space hai: "`.ladies` ke andar kahin ek berth". Class bay par hai, berth par nahi. `.booked` pehle poochho, kyunki ladies wale bay me bhi li hui berths hain.

**3. Mark ko hatao aur lagao.** Naya lagane se pehle purana dhoondho, agar koi ho:

```js
const old = document.querySelector(".berth.mine");
if (old !== null) old.classList.remove("mine");
berth.classList.add("mine");
```

Koi apni hi berth par phir tap kare to class hatkar turant wapas aa jaati hai.

**4. Uske bay ka title.** Pehle bahar, phir andar: `berth.closest(".bay")` is berth ke aas-paas ka bay hai, aur us par `querySelector` sirf usi bay ke andar dhoondhta hai.

## Aam galtiyan

- **`spot.parentElement`.** Ye theek ek kadam jaata hai. Number ke liye sahi hai, par bed ke andar ki line do kadam andar hai.
- **`null` ki jaanch nahi.** Farsh par tap script ko error dekar rok deta hai.
- **`spot.matches(".booked")`.** Class berth par hai. Uske number par tap is sawaal se nikal jaata hai, aur li hui berth de di jaati hai.
- **`document.querySelector(".bay-title")`.** Ye hamesha pehla title dhoondhta hai, isliye har berth Bay 1 me hoti hai.

## Poora solution

[[code-tabs]]
