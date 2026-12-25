## Samasya

**Ek patient ko hatao taaki doctor jitna jaldi ho sake band kare.**

```text
Input   Output
4       14 3
0 4
1 9
12 3
12 1
```

Patient 3 ke bina minute 0 se 4 aur 9 minute ka kaam hai, phir aakhri patient ka 1 minute, to wo 14 par band karta hai. Baaki choices 16 par band karti hain.

## Samasya samjho

- Patients ka order wahi rehta hai.
- Koi nahi aaya ho to doctor intezaar karta hai.
- Closing minute barabar ho to sabse chhota patient number print hota hai.

> **Note:** Sabse lambe patient ko bhejna hamesha sahi nahi hota.

## Hal tak pahuncho

### Example 1: ek khaali gap

Patients lo (0, 50), (60, 1) aur (61, 1). Doctor 62 par band karta hai. Patient 1 ke bina bhi 62 par, kyunki baaki der se aate hain. Patient 3 ke bina 61 par. To answer patient 3 hai, jabki patient 1 kaafi lamba hai.

**Kyun ye example?** Khaali gap usse pehle ki har bachat ko nigal jaata hai.

### Brute force

Har patient hata kar queue par dobara chalo. 50000 patients par ye 2.5 billion steps hain.

### Optimal

`v[i]` ko `a[i]` plus `i` se ant tak ke saare durations maano: agar patient `i` aane ke baad doctor break na le to closing minute. Asli closing minute sabse bada `v[i]` hai. Patient `j` hatao. `i < j` wala har `v[i]` `d[j]` se ghatta hai, `i > j` wala har `v[i]` waisa rehta hai, aur `v[j]` gayab ho jaata hai. To `j` ka answer prefix maximum minus `d[j]` aur suffix maximum me se bada hai. Ek pass me saare `j` try karo.

## Code likho

Input padho, `earliestClose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clinic-queue-one-patient-sent-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `v[j]` minus `d[j]` ko bhi rakhna. Hataya gaya patient aata hi nahi, to uska koi intezaar nahi karta.

**Finish time ko maximum ki tarah likho, phir removal prefix aur suffix ka kaam ban jaata hai.**
