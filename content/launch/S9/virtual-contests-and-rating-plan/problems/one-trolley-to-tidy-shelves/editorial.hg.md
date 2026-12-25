## Samasya

**Ek trolley se shelf counts `a` ko `b` banane aur shelf 1 par lautne ke kam se kam steps batao.**

```text
Input       Output
5 2         10
3 0 0 0 0
0 2 0 0 1
```

Chaar gaps ke left ka surplus 3, 1, 1 aur 1 hai. `C = 2` ke saath unhe dono taraf 2, 1, 1 aur 1 trips chahiye, yaani 10 steps.

## Samasya samjho

- Gap matlab do padosi shelves ke beech ka 1 step ka raasta.
- Gap ka surplus uske left wali shelves par `a[i] - b[i]` ka sum hai.
- Positive surplus ko right jaana hai, negative ko wapas laana hai.

> **Note:** Tum wahin khatam karte ho jahan se shuru kiya, isliye har gap jitni baar right jaata hai utni hi baar left.

## Hal tak pahuncho

### Example 1: ek gap jahan le jaane ko kuch nahi

`C = 3`, `a = 0 0 5` aur `b = 0 5 0` lo. Pehle gap ka surplus 0 hai, par shelf 3 tak pahunchne ke liye use paar karna hi hai: 2 steps. Doosre gap ka surplus -5 hai, to dono taraf 2 trips: 4 steps. Total 6.

**Kyun ye example?** Isse gap paar karne ki do alag wajah dikhti hain: kahin pahunchna, aur parcels dhona.

### Brute force

Chalne, load aur unload karne ka har order saare states par search se try karo. Shelves ke contents exponential badhte hain, to ye sirf kuch hi parcels par chalta hai.

### Optimal

Ek gap dekho. Usse net `|p|` parcels guzarne hain aur har crossing zyada se zyada `C` le jaati hai, to kam se kam `ceil(|p| / C)` crossings us taraf, aur utni hi wapas. Agar gap ke aage koi galat shelf hai, to `p` 0 hone par bhi kam se kam 1 chahiye. Ye saari bounds ek saath haasil ho sakti hain, isliye jawab aakhri galat shelf se pehle ke gaps par inka sum hai. 64-bit numbers lo.

## Code likho

Input padho, `minSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-trolley-to-tidy-shelves-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: zero surplus wale gap ko koi step na dena, jabki aage ki shelves theek karne ke liye use chalna padta hai.

**Jab raasta mushkil lage, to gino ki har ek edge kitni baar use honi hi hai.**
