## Samasya

**Parchi saaf karo: comments aur khaali lines hatao, spaces theek karo aur do chhote words poore likho.**

```text
Input               Output
# call the family   Dolo 650 twice a day
Dolo   650  BD      ORS once a day after food

ORS OD after food
```

Pehli line comment hai aur teesri khaali, to dono jaati hain. Baaki do mein spaces ek reh jaate hain aur `BD` aur `OD` poore likhe jaate hain.

## Samasya samjho

- Comment mein `#` se pehle spaces ho sakte hain.
- Sirf spaces wali line khaali maani jaati hai.
- Chhote words tabhi badalte hain jab akele khade hon.

> **Note:** `(`, `,` ya `-` jaise signs word ka hissa nahi hain.

## Hal tak pahuncho

### Example 1: Ek bikhri line

`  Cipla   OD,  CODE ` lo. Dabane par ` Cipla OD, CODE ` milta hai, aur trim siron ke spaces hatata hai. Line khaali nahi hai. `OD` ke baad comma hai, to badalta hai; `CODE` ke andar ka `OD` letters se juda hai, to rehta hai.

**Kyun ye example?** Ismein spaces ke rules aur word ka rule ek hi line par dikhte hain.

### Brute force

Har rule ke liye alag `sed`, pipe se jude, wahi jawab dete hain par chhote kaam ke liye kai programs shuru karte hain.

### Optimal

Saare commands ek `sed` mein rakho, har ek apne `-e` mein. Pehle `^ *#` se comments hatao. Phir spaces ke jhund dabao, aur dono siron se ek space trim karo. Ab `^$` hatao, kyunki spaces wali line abhi khaali hui hai. Aakhir mein `\bOD\b` aur `\bBD\b` ko `g` flag ke saath badlo, taaki line ki har copy badle.

## Code likho

Input padho, `tidy_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: Trim se pehle khaali lines hatana. Tab spaces wali lines output mein blank lines bankar pahunchti hain.

**Edits ki chain mein har command wahi dekhta hai jo pichhle ne chhoda.**
