## Idea

Kuch niyamon ko ek saath do fields chahiye. Booking shuru hone se pehle khatam ho, to akeli koi field galat nahi hai. Isliye do round hain: pehle har field apne aap me, phir jodiyan. Har jodi ke liye teen sawaal: **kya** compare karna hai, **kab** compare kar sakte hain, aur galti **kahan** likhni hai?

## Ek-ek kadam

**1. Pehle fields.** `z.iso.datetime({ offset: true })` ko date, time aur zone teeno chahiye. `offset: true` ke bina wo sirf `Z` leta hai. Bina zone ka time mana hai: Kochi ke nau baje aur London ke nau baje ek hi pal nahi hain.

**2. Pal compare karo, text nahi.** `16:00+05:30` asal me `12:30Z` se pehle aata hai, par text me baad ka lagta hai. `Date.parse` dono ko milliseconds bana deta hai, aur zone ka jhanjhat khatam:

```js
const length = ({ start, end }) => Date.parse(end) - Date.parse(start);
```

Ab teen ghante ek seedha number hai: `3 * 60 * 60 * 1000`.

**3. Kahan.** Object par laga `refine` apni galti poore object par likhta hai. `path: ["end"]` use us field par likhta hai jise bhejne wale ko theek karna hai.

**4. Kab.** Chaunkane wali baat yahan hai. Object par laga seedha `refine`

- tab **nahi** chalta jab kisi field ka type galat ho, isliye `"minPlayers": "8"` ye chhupa deta hai ki end, start se pehle hai;
- tab **chalta hai** jab type sahi ho par field apna niyam tode, isliye bina zone ka `start` bhi compare ho jaata hai.

Uska option `when` ye faisla hamare haath me deta hai. `right("start", "end")` sirf in do ko `Fields.pick` se check karta hai, aur niyam tabhi chalta hai jab dono sahi hon.

**5. Jawab ka ek form.** `new Date(start).toISOString()` hamesha `Z` deta hai. List padhne wala zone ke baare me soche bina time compare kar sakta hai.

## Doosra tareeka, utna hi achha

Fields check karo, phir do seedhe `if` se jodiyan dekho. Ya har jodi ka ek chhota schema banao, sab chalao aur errors jod do. `when` bas sab kuch ek schema me rakhne ka tareeka hai.

## Aam galtiyan

- **Text par `b.end > b.start`.** Jis test me dono zone ek hon, wahan ye hamesha chalta hai.
- **Poore ghante ginna.** `Math.floor(ms / HOUR) <= 3` teen ghante pachaas minute ko bhi jaane deta hai. Milliseconds compare karo.
- **`<=` ki jagah `<`.** Theek 3 ghante chalenge, aur `minPlayers` aur `maxPlayers` barabar ho sakte hain. End aur start barabar nahi ho sakte.
- **`path` bhoolna.** Tab `issue.path[0]` `undefined` hota hai, aur jawab kisi field ka naam hi nahi batata.

## Poora solution

[[code-tabs]]
