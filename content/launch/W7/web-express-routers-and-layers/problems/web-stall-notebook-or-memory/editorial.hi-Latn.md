## Idea

`books.js` kabhi nahi poochta ki kitaabein kahan hain. Wo `all`, `find`, `add` aur `remove` call karta hai, aur jiske paas ye chaar hain wo uske peeche khada ho sakta hai. Methods ka ye set hi store ki **shape** hai. Aapka kaam usi shape ka doosra store hai, aur ek shape ka matlab sirf ek jaise naam nahi: `null`, `undefined` nahi; `false`, error nahi; har baar promise; aur aisa object jise lene wala badal sake.

## Ek-ek kadam

**1. Ek hi jagah chuno.** `server.js` ek baar `BOOK_FILE` dekhta hai aur store routes ko de deta hai. File ke baare me koi `if` aur kahin nahi hai.

**2. Pehla start.** Jo file nahi hai use padhne par `ENOENT` code wala error aata hai. Sirf uska matlab hai "khaali stall". Baaki har error aage throw hota hai: agar file kharab hai aur aapne khaali list de di, to agla `add` purana sab kuch mita kar likh dega.

**3. Aakhri id file me jaati hai.** Kitaabein 1, 2 aur 3 hain; 3 hatao aur ek jodo. "Sabse badi id plus ek" phir se 3 deta hai, aur kitaab 3 ka purana bill ab kisi aur kitaab ki baat karta hai. Isliye file me `{"lastId": 3, "books": [...]}` rehta hai.

**4. Ek waqt me ek badlaav.** Badlaav matlab padho, badlo, likho, aur har `await` par doosri request andar aa sakti hai. Do add jinhone purani file padhi, dono apni list likhte hain, aur ek kitaab gayab. Isliye har badlaav pichle wale ka intezaar karta hai:

```js
const mine = last.then(async () => { /* load, change, write */ });
last = mine.catch(() => {});
```

`catch` ki wajah se ek fail hua write baad walon ko nahi rokta.

**5. Object kiska hai?** Yahan har read file ko naye sire se parse karta hai, isliye lene wale ko hamesha apne objects milte hain. Agar aap kitaabein memory me bhi rakhte hain, jo tez hai, to copies do. `books.js` me student price us kitaab ko badalta hai jo use mili. Ye allowed hai, aur isse kitaab sabke liye sasti nahi honi chahiye.

## Do store kyun

Tests memory store ke saath chalte hain: tez, aur baad me kuch saaf nahi karna. Asli program file ke saath chalta hai, baad me database ke saath, aur `books.js` ka ek akshar bhi nahi badalta. Kaam par log **wahi tests dono store par** chalate hain, kyunki jo memory store asli se thoda narm ho wo bugs chhupa leta hai.

Asli program pehle doosri file me likhta aur phir use rename karta, taaki likhte waqt bijli jaane par aadhi file na bache. Ek file par do program hon to queue kaafi nahi. Uske liye hi database hote hain.

## Aam galtiyan

- **`books.find(...)` ko waise hi aage de dena.** Koi na mile to wo `undefined` deta hai, route `null` ka intezaar karta hai, aur jawab khaali `200` hota hai.
- **Har error ko "file nahi hai" maan lena.**
- **Asli list hi de dena.** Route me `list.sort()` usi list ko badalta hai jo use di gayi thi.

## Poora solution

[[code-tabs]]
