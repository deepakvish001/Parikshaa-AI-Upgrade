## Idea

MongoDB me `Date` ek pal hai, aur wo UTC me rakha jaata hai. Wo pal kis **din** ka hai, ye is par hai ki aap kiski ghadi dekh rahe ho. India me 1 December ke 05:15 par UTC me abhi 30 November ke 23:45 baje hain. Isliye India ki ghadi **do** jagah chahiye: din ke naam ke liye, aur mahine ke dono siron ke liye.

## Ek-ek kadam

**1. Din ka naam.** `$dateToString` pal ko text banata hai, aur `timezone` batata hai kiski ghadi dekhni hai:

```js
{ $dateToString: { date: "$at", format: "%Y-%m-%d", timezone: "+05:30" } }
```

Isi text ko group ka `_id` banao, aur ek Indian din ke saare pours saath aa jaate hain. Mahinon ke liye format `"%Y-%m"` hai. Zone ko `"Asia/Kolkata"` bhi likh sakte ho. Jo desh garmi me apni ghadi badalta hai uske liye aisa naam hi chahiye, kyunki uska offset poore saal ek jaisa nahi rehta.

**2. Mahine ke sire.** India me December 00:00 baje shuru hota hai, jo UTC me 30 November ke 18:30 hain:

```js
const startOf = (year, month) => new Date(Date.UTC(year, month - 1) - AHEAD);
```

`Date.UTC` mahine 0 se ginta hai aur khud aage badh jaata hai: mahina 13 agle saal ki January ban jaata hai. Isliye kisi bhi mahine ka ant bas agle mahine ki shuruaat hai.

**3. Yahan se, wahan tak, par wo khud nahi.**

```js
{ $match: { at: { $gte: from, $lt: to } } }
```

`$lt` aur agli shuruaat ke saath ye jaanna hi nahi padta ki mahine me 28, 30 ya 31 din hain.

**4. Label se sort karo.** Pehle saal, phir mahina, phir din, sab me aage zero: aisa text samay ke order me hi sort hota hai.

## Ek aur sahi tareeka

Pehle label banao, phir wo documents rakho jinka label us mahine ka hai. Ye chhota hai aur sahi bhi. Par tab MongoDB ko khaate ke har pour ka label nikalna padta hai, jabki `at` par do sire index use kar sakte hain. Das saal baad ye bada fark hai.

## Aam galtiyan

- **Time zone hi nahi.** 05:30 se pehle ka saara doodh ek din pehle chala jaata hai.
- **Naam sahi, par mahina UTC me kaata.** 1 tareekh ke sabse pehle pours gayab hain, aur unki jagah agle mahine ki 1 tareekh wale aa gaye.
- **31 tareekh tak.** November me JavaScript 31 tareekh ko 1 December bana deta hai, aur wo din list me ghus aata hai.
- **Sirf mahine se group karna.** Tab har saal ka December ek hi line me gir jaata hai.

## Poora solution

[[code-tabs]]
