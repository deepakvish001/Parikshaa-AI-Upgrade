Har shaam label desk ke server ko `SIGTERM` signal se rukne ko kaha jaata hai, aur printer se aadha label nikalta hai. **`closing.js` me `closeWhenTold(server, database, limitMs)` poora karo.** Ise server ke sunne se pehle ek baar call kiya jaata hai.

Program ko `SIGTERM` ya `SIGINT` (Ctrl+C) mile to:

1. **Darwaza turant band.** Naya caller lautaya jaata hai: port par ab koi nahi sunta.
2. **Jo chal raha hai wo poora hota hai.** Jo request shuru ho chuki, use poora jawab milta hai.
3. **Phir database band hota hai**, `await database.close()` se, aur sirf ek baar. Chhapte label ko uski zaroorat hai.
4. **Phir program khatam hota hai**, exit code **0** ke saath.

**Limit.** Is sab ke liye signal se `limitMs` milliseconds hain. Tab tak poora na ho, wajah kuch bhi ho, to program exit code **1** se khatam hota hai.

**Do baatein aur**

- Browser jawab ke baad bhi apni line agle sawaal ke liye khuli rakhta hai. Jis line par kuch nahi chal raha wo program ko na roke, tab bhi jab uska aakhri jawab signal ke baad poora hua ho.
- Desk band hote waqt signal doosri baar aa sakta hai. Usse kuch nahi badalta.

`evening.js` ek shaam chala kar batata hai ki kaisi rahi: `node evening.js one-label`

```
label 4: whole
late caller: turned away
database: closed
```

`desk.js` seedha `node:http` server hai. Koi package nahi hai.
