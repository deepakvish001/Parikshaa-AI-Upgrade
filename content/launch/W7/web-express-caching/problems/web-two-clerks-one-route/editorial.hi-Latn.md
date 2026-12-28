## Idea

Server ko pata nahi ho sakta ki kiske paas page khula hai. Par clerk ka browser bata sakta hai ki **usne route ki kaun si haalat dekhi thi**. Agar abhi bhi wahi haalat hai to kuch kho nahi sakta, aur save ho jaata hai. Nahi to clerk ko nayi haalat milti hai aur wo dobara sochta hai.

## Ek-ek kadam

**1. Tag.** Ye store me rakhe route se banta hai, isliye server ise kabhi bhi nikaal sakta hai aur kuch yaad nahi rakhta:

```js
function tagOf(route) {
  return `"${createHash("sha256").update(JSON.stringify(route)).digest("base64url").slice(0, 20)}"`;
}
```

Version number, jo har save par badhta hai, bhi utna hi achha hai. Kaam ki jagah log aksar wahi use karte hain, table ke ek column ki tarah.

**2. Order.** Pehle `404`, phir `428` ("batao tumne kya dekha tha"), phir `412`. `412` ke saath route aur uska tag jaata hai, taaki page dono haalat dikha sake aur dobara save kar sake.

**3. Dekhna aur save karna ek hi kadam.** `save` me 25 ms lagte hain. Is beech compare karne wali doosri request ko abhi bhi purana route milta hai. Isliye poora kaam pichle kaam ka intezaar karta hai:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

`catch` ki wajah se ek fail hua save baad walon ko nahi rokta. Database ho to version ko update ki condition me daalte hain aur dekhte hain ki kitni rows badli.

## Aam galtiyan

- **Compare karo, phir save karo.** Haath se kiye har test me sahi. Teen save ek saath aaye to sabko `200` milta hai, aur do badlaav chupchaap kho jaate hain.
- **Tag aaya ho tabhi compare karna.** Jis laaparwah caller ke liye niyam bana hai, wahi seedha nikal jaata hai.
- **Save ke baad purana tag dena.** Clerk save karta hai, ek aur cheez badalta hai, aur sunta hai ki koi aur aa gaya tha.
- **Express ka banaya tag use karna.** Wo `W/` se shuru hota hai, yaani weak tag, aur HTTP standard kehta hai ki weak tag `If-Match` me kabhi fit nahi hota.

## Poora solution

[[code-tabs]]
