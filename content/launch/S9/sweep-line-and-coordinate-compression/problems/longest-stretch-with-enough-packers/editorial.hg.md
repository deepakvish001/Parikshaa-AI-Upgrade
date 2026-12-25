## Samasya

**Wo sabse lamba bina ruka time nikaalo jab floor par kam se kam k packers hon.**

```text
Input   Output
3 2     7
1 10
3 8
5 14
```

Minute 1 se ginti 1 hai, minute 3 par 2 hoti hai, 5 se 8 tak 3 hai, aur minute 10 par 1 reh jaati hai. To achha time 3 se 10 tak hai.

## Samasya samjho

- Shift `l_i r_i` ka matlab hai `l_i` se `r_i` tak ka time.
- `k` machine ke liye zaroori packers ki ginti hai.
- Jawab time ka ek hi tukda hai, saare achhe tukdon ka sum nahi.

> **Note:** Same minute par jaane wala aur aane wala packer ek doosre ko cancel karte hain, to stretch chalta rehta hai.

## Hal tak pahuncho

### Example 1: beech me ek handover

k = 2 aur shifts (0, 10), (2, 5), (5, 9) lo. Changes hain 0 par +1, 2 par +1, 5 par 0, 9 par -1 aur 10 par -1. Ginti minute 2 se minute 9 tak bina toote 2 hai, to jawab 7 hai.

**Kyun ye example?** Minute 5 par ek packer jaata hai aur ek aata hai. Events ka galat order stretch ko 3 aur 4 me tod deta.

### Brute force

Time ko har start aur end par kaato aur saari shifts check karke har tukde ke packers gino. Padosi achhe tukde jodo. 40000 shifts par ye karib 3 billion checks hai.

### Optimal

Jo bhi minute aata hai, uske liye us minute par ginti ka total change rakho. In minutes par order me chalo aur change jodo. Jab ginti pehli baar `k` tak pahunche, us minute ko start yaad rakho. Jab `k` se neeche gire, stretch yahin khatam hai: uski lambai best se milaao. Aakhir me ginti hamesha 0 par lautti hai, isliye aakhri stretch bhi band ho jaata hai.

## Code likho

Input padho, `longestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-stretch-with-enough-pa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same minute ke -1 ko +1 se pehle lagana aur beech me check karna.

**State judge karne se pehle ek instant par hone wali har cheez lagao.**
