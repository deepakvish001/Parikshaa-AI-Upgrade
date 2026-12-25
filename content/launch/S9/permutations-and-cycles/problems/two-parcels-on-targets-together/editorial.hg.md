## Samasya

**Har sawaal ke liye pehli raat batao jab dono parcels apni target shelves par hon.**

```text
Input       Output
5 3         5
2 3 1 5 4   3
1 3 4 5     -1
1 1 4 5
1 4 4 5
```

Cycles me 3 aur 2 shelves hain. Raat 5 ka 3 se remainder 2 aur 2 se remainder 1 hai, jo pehle sawaal ko chahiye.

## Samasya samjho

- Sawaal me do shuruaati shelves aur do targets hain.
- Parcel ki cycle ke bahar wala target matlab `-1`.
- Raat 0 bhi ginti hai.

> **Note:** Ek parcel apni cycle ki tay shelf par har `len` raat me ek baar aata hai.

## Hal tak pahuncho

### Example 1: 4 aur 6 shelves ki do cycles

Pehla parcel raaton 2, 6, 10, 14, waghera par target par hota hai. Doosra raaton 4, 10, 16 par. Dono lists me pehli common raat 10 hai. Agar doosri list 3, 9, 15 hoti to usme sirf odd raatein hoti aur pehli me sirf even, to koi jawab na hota.

**Kyun ye example?** Lengths me factor 2 common hai, wahi tay karta hai ki dono lists kabhi milengi ya nahi.

### Brute force

Dono parcels ko raat-dar-raat chalao. Do lambi cycles saath me lagbhag 60 crore raat baad repeat hoti hain, aur sawaal 20000 hain.

### Optimal

Har cycle ek baar chalo aur har shelf ki cycle aur position rakho. `a` se shuru parcel `x` par `d1 = (place[x] - place[a]) mod len1` raat baad hota hai aur phir har `len1` raat me. To `t = d1 + len1·k` aur hume `t mod len2 = d2` chahiye. Yaani `len1·k ≡ d2 - d1 (mod len2)`. `g = gcd(len1, len2)` lo. Agar `g` right side ko divide nahi karta to jawab `-1`. Warna sab kuch `g` se divide karo aur `len1/g` ke inverse se multiply karo, jo extended Euclid deta hai. `0..len2/g - 1` me sabse chhota `k` sabse chhoti raat deta hai.

## Code likho

Input padho, `meetingNights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-parcels-on-targets-togethe-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: gcd se divide kiye bina inverse lagana, ya sochna ki common factor ka matlab hamesha koi jawab nahi.

**Cycle time ke sawaal ko remainder me badal deti hai.**
