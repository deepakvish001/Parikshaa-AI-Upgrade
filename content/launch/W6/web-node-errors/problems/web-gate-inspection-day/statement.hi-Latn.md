Saal me ek baar Bhairon Ghat ke dam ka har gate khola aur phir band kiya jaata hai. Khula chhoota gate khet dubo deta hai. **`inspect.js` aur `last-words.js` likho.** `main.js` inhi se `day.txt` ka kaam karta hai.

**`inspect(name, work)`**

- Ye `await openGate(name)` se gate kholta hai aur `work(gate)` call karta hai. `work` async function bhi ho sakta hai, seedha function bhi.
- Kaam khatam hone par, achhe se ya bure se, ye `gate.close()` ko ek baar await karta hai. Uske baad hi caller ko kaam ka jawab milta hai, ya **wahi error** jo kaam ne throw kiya.
- Jo gate khula hi nahi, use band nahi karte: caller ko `openGate` ka error milta hai.

**`keepLastWords()`**

`main.js` ise shuru me ek baar call karta hai. Uske baad, jab kisi error ko koi na pakde, chahe wo timer me throw ho ya reject hue promise me:

- line `crash: <message>`, error ke message ke saath, `crash.txt` ke end me judti hai. Pehle ki lines rehti hain; file na ho to ban jaati hai.
- Program exit code **1** se khatam hota hai aur aage kuch nahi karta.

**Example.** Diye gaye `day.txt` par ye print hota hai

```
gate 2 open
gate 2 shut
gate 2 level: 140
gate 5 open
gate 5 shut
not done: the rope snapped
day over
```

Line `yard timer the lamp fell` ho (timer me error), to `crash.txt` me `crash: the lamp fell` aata hai aur koi agli line nahi hoti.
