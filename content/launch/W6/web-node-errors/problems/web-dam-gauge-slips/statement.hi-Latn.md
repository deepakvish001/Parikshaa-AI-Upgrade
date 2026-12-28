Rohni dam ka chowkidar har ghante paani ka level ek parchi par likhta hai. Kuch parchiyan bheegi, aadhi likhi ya khaali aati hain. `main.js` diya hua hai: wo parchiyon ki file padhta hai, sahi level note karta hai, parchi kyun mana hui ye print karta hai, aur agli par badh jaata hai.

**`gauge.js` me `readLevel(slip)` poora karo.** Use ek parchi text ke roop me milti hai, jiske dono siron par space nahi hota.

- **Sahi parchi** me ek number, ek space aur `m` hota hai: `412.6 m` ya `415 m`. Number me decimal point ho sakta hai, aur wo `0` se `450` tak hota hai, dono shaamil. Use number banakar return karo.
- **Baaki har parchi mana hoti hai.** Kuch return nahi hota; function throw karta hai, aur `main.js` ko pakde gaye error ke `message` me inme se ek text milna chahiye:

| Parchi | `message` |
|---|---|
| khaali hai | `empty slip` |
| sahi parchi jaisi likhi nahi hai: `fog`, `412,6 m`, `398 ft`, `405`, `-2 m` | `not a level: fog` |
| 450 se upar hai | `above the dam: 512 m` |

Colon ke baad parchi waisi hi aati hai jaisi likhi thi.

`node main.js monday.txt` ye print karta hai:

```
noted: 412.6 m
refused: not a level: fog
noted: 415 m
refused: empty slip
refused: above the dam: 512 m
noted: 409.5 m
highest: 415 m
```
