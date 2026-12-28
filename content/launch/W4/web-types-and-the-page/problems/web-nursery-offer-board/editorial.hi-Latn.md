## Idea

`card.querySelector(".old")` ek sawaal ka jawab hai: kya is card me aisa hissa hai? Jawab ek element hai, ya kuch na ho to `null`. TypeScript ise `Element | null` likhta hai, aur jab tak tum ye na poochho ki dono me se kya haath me hai, wo `.textContent` padhne nahi deta.

## Kadam dar kadam

**1. Error ko page ke saath padho.** `Object is possibly 'null'` aur Hibiscus ke baad ruka hua board, dono ek hi baat hain. Rose ke card me badge nahi hai, search `null` deta hai, uska text padhne par error aata hai, aur aage ke kisi paudhe ko line nahi milti.

**2. Padhne se pehle poochho.** Result ko constant me rakho aur jaancho:

```ts
const part = card.querySelector(selector);
return part === null ? "" : part.textContent;
```

Test ke baad `part` ek `Element` hai, aur uska text padhna safe hai. Chaaron hisson ko yahi do lines chahiye, isliye wo ek chhote function `textOf` me jaati hain.

**3. Line jodo.** Naam aur daam se shuru karo, wo har card me hain. `, was …` tabhi jodo jab purana text khaali na ho, aur brackets tabhi jab badge ka text khaali na ho. Gayab hissa aur khaali hissa dono `""` dete hain, isliye ek hi test dono ko sambhalta hai.

## Aam galtiyan

- **Search ke baad `!`.** Iska matlab hai "bharosa karo, ye kabhi `null` nahi". Badge ke liye ye sach nahi. Uske baad likha test aaj chal sakta hai, par types ab us test ko bekaar kehte hain, aur agla insaan use hata deta hai.
- **Sirf `?.`.** Page ab nahi rukta, par gayab text `undefined` hai, aur template wahi shabd chhaap deta hai: `was undefined`.
- **`document.querySelector`.** Wo poore page ka pehla match deta hai, isliye har paudhe ko Hibiscus ka offer mil jaata hai. Card ke andar dhoondho.
- **Sirf ye poochhna ki badge hai ya nahi.** Tulsi ka badge khaali hai, aur board par `()` dikhta hai.

## Poora solution

[[code-tabs]]
