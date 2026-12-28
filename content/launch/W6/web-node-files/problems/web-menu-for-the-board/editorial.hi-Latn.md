## Idea

Jo program kisi file par kaam karta hai uske aksar teen kadam hote hain: text padho, use badlo, likh do. Disk se baat sirf pehla aur aakhri kadam karte hain. Beech me tumhare paas ek seedhi string hai, aur wahan wahi JavaScript chalti hai jo tum pehle se jaante ho.

Disk par hota kya hai? Akshar nahi, sirf bytes: 0 se 255 tak ke numbers. `J` ek byte hai, `₹` teen. `"utf8"` us niyam ka naam hai jo bytes ko akshar banata hai. Use chhod do to `readFile` tumhe bytes hi ek `Buffer` me de deta hai, jaisa starter ne dikhaya.

## Ek-ek kadam

**1. Padho.** `await` zaroori hai: uske bina `menu` ek promise hai, aur promise ke paas `split` nahi hota.

**2. Badlo.** Text ko lines me kaato aur khaali lines hata do. Zyadatar editors file ke end me line end lagate hain, isliye `split("\n")` ke baad aakhri tukda aksar khaali text hota hai.

```js
const lines = menu.split("\n").filter((line) => line !== "");
```

**3. Likho.** `join("\n")` list ko phir se ek text banata hai, aur ek `writeFile` use disk par rakh deta hai.

## Aam galtiyan

- **`writeFile` ki jagah `appendFile`.** Ye end me jodta hai. Pehli shaam sab sahi dikhta hai; doosri shaam kal ki dishes bhi board par hoti hain.
- **`writeFile` ko list de dena.** Wo tukde ek ke baad ek likhta hai, beech me kuch nahi, isliye saari dishes ek hi line me aa jaati hain.
- **`menu.txt` program me hi type kar dena.** Phir command ke words kuch nahi karte.

## await ke saath, ya Sync?

`readFileSync` poore program ko tab tak rok deta hai jab tak disk jawab na de. Chhota program, ek kaam, chalane wala ek insaan: yahan isse koi nuksaan nahi. Server alag hai: wo ruka to baaki sab log bhi ruke. Wahan promises lo.

## Kaam par

Reports, price lists aur settings, sab isi shakl ke programs se guzarte hain. Yahan file ka naam command type karne wale se aata hai, isliye use current folder me dhoondhna sahi hai.

## Poora solution

[[code-tabs]]
