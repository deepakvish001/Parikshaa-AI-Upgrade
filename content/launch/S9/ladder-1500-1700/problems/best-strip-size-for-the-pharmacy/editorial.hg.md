## Samasya

**Wo strip size chuno jisse total kharch sabse kam ho.**

```text
Input   Output
2 1     3 12
3 6
```

Zarooratein 3 aur 6, packing 1: size 3 me 1 + 2 strips, har ek 4 rupees, yaani 12. 1 se 6 tak koi aur size sasta nahi.

## Samasya samjho

- `a[i]` ek patient ki zaroorat hai, jo sirf poori strips se poori hoti hai.
- Size `s` ki strip ka daam `s + h` hai.
- Jawab me pehle size, phir kharch.

> **Note:** Sabse badi zaroorat M se bada size bhi har ek ko ek strip deta hai, mehngi, to wo kabhi nahi jeetta.

## Hal tak pahuncho

### Example 1: teen patients aur packing 2

Zarooratein 2, 5, 7 aur size 3. Kam se kam 1: 3 patients. Kam se kam 4: 2 patients. Kam se kam 7: 1 patient. To 6 strips, har ek 5 rupees, kharch 30. Seedha 1 + 2 + 3 bhi 6 hai.

**Kyun ye example?** Ek hi strip count do taraf se dikhta hai: patient by patient, ya level by level.

### Brute force

Har size ke liye har patient ki strips jodo. Ye 100000 sizes guna 100000 patients hai.

### Optimal

Patient ko apni zaroorat se neeche ke har point 0, s, 2s, ... ke liye ek strip chahiye. To total strips = 0 se upar wale patients, plus s se upar wale, plus 2s se upar wale, aur aage. Suffix count se har ek turant milta hai. Size s ke paas lagbhag M / s points hain, aur sab sizes ka sum lagbhag M ln M, karib 1.2 million steps. Har size ka daam nikaalo aur pehla best rakho.

## Code likho

Input padho, `bestStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-strip-size-for-the-pharma-run]]

Time complexity O(n + M log M) hai aur extra space O(M) hai.

Aam galti: sirf zarooraton me dikhne wale sizes try karna.

**Jab har divisor try karna ho, uske multiples dekho: total sirf M ln M hai.**
