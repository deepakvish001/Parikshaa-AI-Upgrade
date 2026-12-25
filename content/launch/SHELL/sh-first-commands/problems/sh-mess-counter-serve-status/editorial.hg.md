## Samasya

**Do commands ke status se ek function teen tarah se jawab kaise deta hai?**

```text
Input   Output
2 1 3   Asha: served
Asha    code: 0
Ravi    Ravi: pay first
Asha    code: 1
Asha    Kabir: not a resident
Ravi    code: 2
Kabir   plates: 1
```

Asha dono checks pass karti hai, Ravi doosra fail karta hai, aur Kabir pehla, isliye sirf ek plate milti hai.

## Samasya samjho

- Command haan ya na apne status se batata hai, text se nahi.
- `serve` ko print bhi karna hai aur return bhi.
- Fees se pehle residence check hota hai.

> **Note:** function ke andar status `return` set karta hai; `echo` nahi.

## Hal tak pahuncho

### Example 1: hostel chhod chuka student

Sana lo, paid list mein hai par resident nahi. `resident "Sana"` fail hota hai, to `||` ke baad wala part chalta hai: wo `Sana: not a resident` print karke 2 return karta hai. `paid` se poocha hi nahi jaata. Script `$?` se 2 padhti hai aur plate nahi deti.

**Kyun ye example?** ye dikhata hai ki checks ka order matter karta hai.

### Brute force

Dono commands chalao, har ek ke turant baad `$?` save karo, aur `if` ladder mein dono numbers compare karo. Chalta hai, par status turant save karna padta hai, kyunki agla command use badal deta hai.

### Optimal

`resident "$1" || { ...; return 2; }` baahar walon ko sambhalta hai aur nikal jaata hai. Phir `paid "$1" || { ...; return 1; }` bina fees walon ko. Jo aakhri line tak pahunche use serve karo, aur safal `echo` status 0 deta hai. Quotes `Asha Rao` jaise naam ko ek tukde mein rakhte hain.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (r + p)) hai aur extra space O(1) hai.

Aam galti: `if` mein sahi line print karna par return na karna, to har call safal dikhti hai aur har student ki plate gin li jaati hai.

**Insaan ke liye print karo, script ke liye status return karo.**
