**`notices.js` me teen functions likho**, control room notices ke liye. Har ek `fn` ko ek baar call karwata hai, abhi ke code ke chalte-chalte kabhi nahi.

| Function | `fn` kab call hota hai |
|---|---|
| `atOnce(fn)` | Chalta hua code khatam hote hi, promises se pehle |
| `soon(fn)` | Promises ke saath ek line me, pehle aao pehle pao |
| `later(fn)` | Jab inme koi na bache, promise chain kitni bhi lambi ho |

Ek function ke do calls order rakhte hain. `later` ka notice khud bhi `atOnce` aur `soon` ke notices aur promises laga sakta hai: sab agle `later` se pehle. `atOnce` kabhi kisi promise ya `soon` notice ke andar se call nahi hota.

`main.js` `plan.txt` ki lines ek hi baar me karta hai: `now` turant print karta hai, `promise` ek `.then` me; `round` ek async function call karta hai jo print karta hai, await karta hai, aur phir print karta hai.

**Example.** Diya gaya `plan.txt`

```
later tea for the night shift
promise level noted
soon gate two checked
round Ravi
atOnce siren tested
now lamp on
```

ye print karta hai

```
Ravi sets out
lamp on
siren tested
level noted
gate two checked
Ravi is back
tea for the night shift
```
