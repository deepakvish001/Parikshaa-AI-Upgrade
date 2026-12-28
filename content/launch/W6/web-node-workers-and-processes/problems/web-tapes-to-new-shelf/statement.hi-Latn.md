Gaon ke buzurgon ne apni kahaniyan tape par sunayi thi. Ek diya hua program, `copy-tapes.js`, unhe library ke naye computer par copy karta hai. **`report.js` poora karo**: wo `copy-tapes.js` ko ek baar start karta hai, jo wo likhta hai use padhta hai, aur end me batata hai ki shelf par kis-kis ki aawaaz hai. `copy-tapes.js` aur uski `box.json` read-only hain.

`copy-tapes.js` har tape ke liye standard output par ek line likhta hai: `copied` ya `skipped`, tape ka number, aur aawaaz kiski hai.

```
copied 1 Imran Qureshi
skipped 5 Mira Devi
```

Jab sab aa jaaye, **`node report.js`** har aawaaz ki ek line print karta hai, usi order me jisme wo pehli baar aayi:

```
Imran Qureshi: 3 copied, 0 skipped
Mira Devi: 1 copied, 1 skipped
Saroj Yadav: 2 copied, 0 skipped
```

- Bada box **1 MB se zyada** lines deta hai. Wo tukdon me aati hain jo kahin bhi khatam ho sakte hain, letter ke andar bhi: bahut se naam Hindi letters me likhe hain.
- Aakhri line ke end me line end nahi hota. Wo bhi ginti me hai.
- Ho sakta hai aakhri lines ek helper likhe, jab `copy-tapes.js` khud khatam ho chuka ho. Wo bhi ginti me hain.
- `copy-tapes.js` standard error par jo likhta hai, jaise `tape 5 is blank`, wo `report.js` ke standard error par jaata hai, report me kabhi nahi.

**Wo kaise khatam hua.** Jo aaya uski report har haal me print hoti hai.

| `copy-tapes.js` | `report.js` ka exit code | Standard error par ek aur line |
|---|---|---|
| 0 se khatam hua | 0 | koi nahi |
| kisi aur code se khatam hua, jaise 4 | wahi, 4 | `copy-tapes ended with 4` |
| signal se maara gaya, jaise SIGKILL | 1 | `copy-tapes was killed by SIGKILL` |
