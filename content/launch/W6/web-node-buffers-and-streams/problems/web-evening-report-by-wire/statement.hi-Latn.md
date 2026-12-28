Har shaam Dhauli ki chowki apni report ek purane taar se dam tak bhejti hai, aur saath me ek sum, jo dikhata hai ki raaste me koi byte bigda to nahi. **`report.js` me async function `receive(wire, sentSum)` likho.**

`wire` ek stream hai. Wo report ko 7 bytes ke Buffers me deta hai, aakhri shayad chhota. `sentSum` bhejne wale ka sum hai: report ke sha256 ke pehle 8 hex digits. Kuch log use bade letters me likhte hain.

Ek object return karo:

| Field | Value |
|---|---|
| `sum` | aaye hue saare bytes ke sha256 ke pehle 8 hex digits, chhote letters |
| `whole` | `true` agar ye bhejne wale ka hi sum hai, bade letters hon ya chhote |
| `lines` | report ki lines, texts ki list, bina `\n` ke |

- Har line `\n` par khatam hoti hai; aakhri me shayad na ho. Us aakhri `\n` se nayi line shuru nahi hoti. Doosri lines ke beech khaali line bhi line hai, `""`.
- Khaali report me koi line nahi: `[]`.
- Bigdi hui report padh kar nahi sunani: `lines` `[]` hai.

**Example.** `main.js` aur `wire.js` diye hue hain. `node main.js evening` file `evening.txt` aur `evening-sum.txt` ka sum leta hai, aur ye print karta hai

```
sum: 34fbec4f
whole
| Evening report, Dhauli post
| Ridge −9°C, no rain
| Lamp oil bought: ₹640
| Night keeper: Meena
```
