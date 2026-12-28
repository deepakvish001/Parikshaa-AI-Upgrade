Sarayu hostel ki saari fee slips ek hi drawer me aati hain. Meera Nair chahti hain ki har shaam wo month ke hisaab se rakh di jaayein. **`tidy.js` me `putAway(folder)` likho.** Read-only `drawer.js` apne pehle run me `slips.json` se folder `drawer` bharta hai, tumhare function ko await karta hai, aur wahan ki har file uske text ke saath print karta hai:

```
node drawer.js
Put away: 3
kept/2026-11/03-a12.txt: Rent ₹4500
kept/2026-11/17-a12.txt: Mess ₹1800
kept/2026-12/01-b07.txt: Rent ₹4500
rules.txt: Keep every slip
```

**Rules**

- Slip ka naam ek date, ek room aur `.txt` hai: `2026-11-03-a12.txt`. Wo drawer ke andar `kept/2026-11/03-a12.txt` par **chali jaati hai**, text waisa hi rehta hai.
- Jo naam `.tmp` par khatam hota hai wo beech me ruka hua scan hai. Use **hata do**.
- Baaki sab wahin rehta hai, jaise `rules.txt` ya `2026-menu.txt`. Drawer ke folders ke andar jo hai wo bhi.
- `putAway` return karta hai ki usne kitni slips rakhin, aur khud kuch print nahi karta.
- **Ye har shaam chalta hai.** Pehle rakhi slips wahin rehti hain. Nayi slips, yaani `drawer.js` ke baad ke words, kisi bhi month ki ho sakti hain, ya ek bhi nahi.

**`node:fs/promises` se**

| Call | Kya karta hai |
|---|---|
| `readdir(folder)` | folder ke andar ke naam deta hai, files aur folders dono |
| `mkdir(path)` | folder banata hai; path ke baad `{ recursive: true }` ho to raaste ke jo folder nahi hain wo bhi |
| `rename(from, to)` | file ko le jaata hai; jis folder me jaana hai wo pehle se hona chahiye |
| `rm(path)` | file hatata hai |

`node:fs` ke `Sync` functions bhi utne hi sahi hain.
