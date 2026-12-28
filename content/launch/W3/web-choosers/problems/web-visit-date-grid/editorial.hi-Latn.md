## Idea

Lagta hai ki script ko mahina, focus wala cell aur row sab yaad rakhna hai. Ek date kaafi hai: **active** din. Page ka mahina uska mahina hai, Tab ka stop uska cell hai, aur har key us par ek hisaab hai. Date badlo, grid phir banao, aur uske cell ko focus do.

## Kadam-kadam

**1. Hisaab `Date` ko karne do.** December ka din 32 matlab 1 January, aur kisi mahine ka din 0 matlab pichhle mahine ka aakhri din:

```js
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const daysIn = (year, monthAt) => new Date(year, monthAt + 1, 0).getDate();
```

Isliye arrows ko mahine ya saal ke ant ke baare me kuch poochhna nahi padta.

**2. Week ko ghumao.** `getDay()` Sunday ke liye 0 deta hai. `(date.getDay() + 6) % 7` Monday ke liye 0 aur Sunday ke liye 6 deta hai. Isse pata chalta hai ki din 1 se pehle kitni jagahein khaali hain, aur `Home` aur `End` ko kitna jaana hai.

**3. Week-dar-week banao.** Pehle week ke Monday se shuru karo. Uska number 0 ya kam ho sakta hai; aisi jagahein khaali cells banti hain. December 2026 Tuesday se shuru hota hai aur use 5 rows chahiye, February 2027 Monday se shuru hota hai aur use 4 chahiye.

**4. Pehle banao, phir focus do.** Naye cells purane ki jagah lete hain, aur focus purane ke saath chala jaata hai. Isliye `moveTo` hamesha naye cell ke `focus()` par khatam hota hai. Mahine ke dono buttons sirf banate hain: insaan abhi button par hi hai.

**5. Chhote mahine se saavdhaan.** `new Date(2027, 1, 31)` 3 March hai. 31 January se `Next month` button February ke upar se kood jaata. Dono me se chhota number lo:

```js
Math.min(active.getDate(), daysIn(year, monthAt))
```

**6. Chunne ka ek hi darwaza.** Click aur keys dono `choose()` bulate hain, aur `isOpen` wahin poochha jaata hai. Band din tak pahuncha ja sakta hai, isliye keyboard wala sun leta hai ki wo khaali kyun nahi hai.

## Aam galtiyan

- **Sirf din ka number milana.** Tab har mahine me 17 hara ho jaata hai.
- **`===` se milana.** Ek hi din ke do `Date` objects do alag objects hain. `getTime()` milao.
- **Date ke liye `toISOString()`.** Wo UTC me likha jaata hai: India ki aadhi raat wahan abhi pichhli shaam hai.
- **Har din Tab ka stop.** Calendar paar karne ke liye tees baar dabana padega.

Poore date grid me aksar mahino ke liye Page Up aur Page Down bhi hote hain.

## Poora solution

[[code-tabs]]
