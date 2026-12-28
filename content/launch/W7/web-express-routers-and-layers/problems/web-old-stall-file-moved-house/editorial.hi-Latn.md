## Idea

Code ko hatakar doosri jagah rakhna ek kaam hai, use behtar banana doosra. Dono alag dino par karo. Hatate waqt sawaal ek hi hai, "kya har caller ko wahi milta hai jo kal milta tha?", aur iska saaf jawab tabhi hai jab raaste me kuch sudhara na jaaye.

Doosra hissa un files ka hai jinhe ek doosre ki zaroorat hai. Books ko batana hai ki kitaab kisne rakhwayi, holds ko kitaab dhoondhni hai. Agar `books.js` `holds.js` ko import kare aur `holds.js` `books.js` ko, to ek circle banta hai, aur wo tikega ya nahi ye is par hai ki **pehle kaun import hua**.

## Ek-ek kadam

**1. Hatane se pehle padho.** Jo ajeeb lage use likh lo: `/ping` header se upar hai, isliye uspar header nahi. `/books/free` `/books/:id` se upar hai. `parseInt` `/books/3-malgudi-days` ko chalne deta hai. Nayi kitaab ka jawab `200` hai, naye hold ka `202`. Books `{"error"}` bolti hain, holds `{"message", "code"}`. Inme se har ek aisa jawab hai jiske bharose koi ho sakta hai.

**2. Jo poore stall ka hai wo `app.js` me rehta hai,** purane kram me: `/ping`, header, JSON parser, dono routers, aakhri 404, error handler. Header parser se pehle aata hai, isliye tooti body ke jawab me bhi wo hota hai.

**3. Dekho ki circle girta kyun hai.** Maano koi program pehle `books.js` import karta hai. Node dekhta hai ki use `holds.js` chahiye aur **pehle** use chalata hai. Ye line turant chalti hai:

```js
const kept = start.holds.map((hold) => ({ ...hold, title: findBook(hold.bookId).title }));
```

`findBook` function declaration hai aur abhi se call ho sakta hai. Par wo `shelf` padhta hai, jo `books.js` ka `const` hai, aur `books.js` ki ek bhi line abhi chali nahi: `Cannot access 'shelf' before initialization`. Pehle `holds.js` import karo to sab theek hai, aur ye zyada bura hai: tab tak chalta hai jab tak koi imports ko sort na kar de.

**4. Circle todo.** Jo dono ko chahiye wo teesri file me jaata hai, jo dono me se kisi ko import nahi karti. Yahan `register.js` me shelf, holds, `findBook` aur `holderOf` hain. `books.js` aur `holds.js` dono use import karte hain aur wo function aage de dete hain jo callers unse chahte hain: `export { findBook };`. Ab saare teer ek hi taraf hain, aur koi bhi kram chalta hai.

## Doosre raaste

Circle se nuksaan nahi hota agar files load hote waqt kuch use na ho: jo functions baad me, request ke waqt, ek doosre ko call karte hain wo theek hain. Isliye shuru ka kaam function ke andar, pehli zaroorat par bhi ho sakta hai. Wo chalta hai, par file me sabse upar kisi ki jodi agli line use phir tod sakti hai. Teesri file wajah ko hi hata deti hai.

Kaam par aise badlaav se pehle log purane program ke jawab bahut si requests par record karte hain aur naye wale se compare karte hain. Phir ek-ek hissa hatate hain, aur har kadam akela live ja sakta hai.

## Aam galtiyan

- **Har file `stall.json` khud padhti hai.** Circle gaya, aur sach bhi gaya: aaj judi kitaab hold nahi ho sakti, kyunki holds ki apni alag shelf hai.
- **Saare errors ki ek shape.** Achhi ichchha hai, agle hafte ke liye, callers ko bata kar.
- **Do imports ki jagah badalna jab tak start na ho jaaye.** Galti wahin hai aur agli file ka intezaar kar rahi hai.

## Poora solution

[[code-tabs]]
