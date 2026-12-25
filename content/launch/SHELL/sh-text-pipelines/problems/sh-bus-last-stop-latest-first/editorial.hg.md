## Samasya

**Har line ka aakhri dash wala hissa, neeche wali line se shuru karke, kaise print karein?**

```text
Input        Output
2            Newest first
depot-noon   level
lake-level   noon
             End of log
```

Log mein do trips hain. Neeche wali `level` par khatam hoti hai aur upar wali `noon` par, to isi order mein print hote hain.

## Samasya samjho

- Aakhri line sabse nayi trip hai.
- Aakhri stop aakhri dash ke baad ka text hai, ya dash na ho to poori line.

> **Note:** stops ki ginti line se line badalti hai, to koi fixed field number kaam nahi karta.

## Hal tak pahuncho

### Example 1: alag lambai ki do trips

`lake-mill-gate` aur phir `park-school` lo. `tac` pehle `park-school` deta hai. `rev` use `loohcs-krap` banata hai, `cut` `loohcs` rakhta hai, aur `rev` use wapas `school` karta hai. Doosri line se `gate` milta hai.

**Kyun ye example?** dono lines ko alag field number chahiye, phir bhi ek hi pipeline dono sambhal leti hai.

### Brute force

Shell loop har line store karke array ko peeche se chal kar har line trim kar sakta hai. Chalta hai, par pipeline se bahut lamba aur bade log par slow hai.

### Optimal

`tac` lines ko ulte order mein print karta hai. Phir `rev` har line ke characters ulta karta hai, to aakhri stop sabse aage aa jaata hai, ulta likha. `cut -d- -f1` use rakhta hai, aur doosra `rev` use sahi likhta hai. Bina dash wali line `cut` se waisi hi nikal jaati hai.

## Code likho

Input padho, `last_stops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: doosra `rev` bhool jaana, ya `tac` (lines ka order) aur `rev` (characters ka order) ko gadbad karna.

**Right se cut karna ho to ulta karo, left se cut karo, phir ulta karo.**
