Raju Sarayu hostel ke students ke liye chawal banate hain, aur us raat ruke guests ke liye bhi. Numbers har shaam alag hote hain, isliye wo program me nahi likhe hain. Program shuru karte waqt diye jaate hain:

```
node rice.js 84 12
```

Pehla number students ka hai, doosra guests ka. **`rice.js` likho** taaki ye command ye print kare:

```
Plates: 96
Rice: 14400 g
```

Sabko ek plate milti hai, aur ek plate me 150 g chawal lagta hai.

**Words kahan hain.** Node command ke words ek list me rakhta hai, `process.argv`. Upar wali command ke liye usme kuch aisa hota hai:

```
[ '/usr/bin/node', '/home/raju/rice.js', '84', '12' ]
```

Pehle do hamesha hote hain: khud Node, aur tumhari file ka path. Tumhare apne words place 2 se shuru hote hain. Har word **text** hai, jaisa quotes se dikhta hai. Starter ye list print karta hai, taaki tum use dekh sako.

**Kya-kya aa sakta hai**

- Jo bhi word diya jaaye wo ek poora number hai, 0 ya usse zyada. Chhuttiyon me 0 students aur kuch guests ho sakte hain.
- Students ka number hamesha diya jaata hai.
- Guests chhode ja sakte hain, jaise `node rice.js 71`. Tab koi guest nahi hai.

Sirf do lines print karo, list nahi.
