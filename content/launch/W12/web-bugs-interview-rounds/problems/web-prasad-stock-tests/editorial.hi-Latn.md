## Pehle ek red test

Mann karta hai ki seedha `stock.js` khol lein. Interviewer ne kuch aur maanga tha: aisa test jo galti dikhaye. To maine store-keeper ka Monday chalaya. Stock me 15 kg achha ghee hai, aur main 20 maangta hoon:

```js
const before = (await ask("/stock/ghee")).data;
assert.equal((await ask("/stock/out", { item: "ghee", kg: 20 })).status, 409);
assert.deepEqual((await ask("/stock/ghee")).data, before);
```

Status sahi tha. **Aakhri** line red thi: 0 kg, koi batch nahi. Jo test status par ruk jaata, wo green hota, aur mujhse kehta ki sab theek hai. Is round ka pehla sabak yahi hai: mana hone ke baad shelf ko phir se dekho.

Tuesday bhi aisa hi nikla. `-5` ko `200` mila, aur 15 kg se 20 ho gaya.

## Phir wajah

Ab mujhe pata hai ki kya dhoondhna hai. `give` me:

```js
for (const batch of usable(item)) {
  const taken = Math.min(batch.kg, missing);
  batch.kg -= taken;
  …
}
return false;
```

Ye pehle leta hai aur baad me pata karta hai. Jab aakhri batch khaali ho jaaye aur 5 kg phir bhi kam hon, to ye `false` kehta hai, aur wapas koi kuch nahi rakhta. Repair pehle poochhta hai:

```js
if (left(item) < kg) return false;
```

Tuesday me store ki galti nahi. Usse zero se bhi kam maanga gaya tha. Darwaza `routes.js` me hai: `kg === 0` zero ko rokta hai aur usse neeche sab ko jaane deta hai. `!(kg > 0)` dono ko rokta hai.

Dono tests green ho gaye, aur ab jaakar mujhe repair par bharosa hai, kyunki maine unhe red dekha hai.

## Har rule ka ek test

Interviewer mere tests un toote hue apps par chalata hai jo main kabhi nahi dekhta. Isliye har rule ko apna sawaal chahiye, aur wo bhi **kinaare par**, kyunki toota app sahi app se wahin alag hota hai:

- Poore 15 kg jaate hain: ye `<` ki jagah likha `<=` pakadta hai.
- Aaj tak achha dahi, aur uske saath kal tak achha dahi.
- Theek least low nahi hai, usse ek kilo kam low hai.
- Do batch, baad wala pehle likha hua, warna order kismat se sahi nikalta hai.
- `-5`, `0`, `"5"`, aur bina `kg` ke.

## Doosri test files kyun kaafi nahi

- **Sirf do reports.** Dono galtiyan pakdi jaati hain. Kharab dahi dene wala app green rehta hai.
- **`FAILED` print karna.** Screen logon ke liye hai. Tests chalane wali machine exit code padhti hai, aur 0 matlab achha. `node:test` use khud set karta hai.
- **Error ke shabd milana.** Doosra sahi app wahi baat alag shabdon me kehta hai, aur mera test use toota hua kehta hai. Vaada status aur data ka tha, shabdon ka nahi.

Ek baat aur: jo test apna server khula chhod de wo kabhi khatam nahi hota. `t.after(() => server.close())` use tab bhi band karta hai jab test fail ho. Aakhri line me likha `close()` pehle red `assert` par hi chhoot jaata.

## Agli baar jaldi kaise dikhe

Jab bhi code loop me kuch leta ho aur ant me "nahi" keh sakta ho, to poochho ki tab tak kya badal chuka hai. Pehle check karo, phir badlo. Aur report aaye to code padhne se pehle use test ke roop me likho: yahi ek pal hai jab aapko pata hai ki kya galat hai, par ye nahi ki kyun.

## Poora solution

[[code-tabs]]
