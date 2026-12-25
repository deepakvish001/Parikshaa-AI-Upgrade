## Samasya

**Har sawaal ke liye a se b tak ke wo slots gino jinhe koi parcel nahi dhakta.**

```text
Input   Output
3 4     5
2 4     3
3 6     1
10 11   3
1 12
7 9
1 3
2 11
```

Parcels slots 2 se 6 aur 10 se 11 dhakte hain. 1 se 12 me 12 slots hain aur 7 dhake hain, to 5 free hain. Slots 7, 8 aur 9 teeno free hain.

## Samasya samjho

- Parcel aur sawaal dono ke ends shamil hain.
- Ek ke upar ek parcels ek slot ko ek hi baar dhakte hain.
- Saare sawaalon ke liye parcels wahi rehte hain.

> **Note:** `a` se `b` tak `b - a + 1` slots hain, aur dhake slots `a - 1` tak ke ghatane hain, `a` tak ke nahi.

## Hal tak pahuncho

### Example 1: ek parcel doosre ke andar

Parcels (3, 9) aur (4, 5) aur sawaal 1 se 10 lo. Doosra pehle ke andar hai, to 3 se 9 ka ek block hai jisme 7 slots hain. Range me 10 slots hain, to 3 free.

**Kyun ye example?** Laaparwah merge block ko 5 par khatam kar deta aur zyada free slots batata.

### Brute force

Har sawaal ke liye saare parcels ko range me kaato aur unka union gino. 20000 parcels aur 20000 sawaal par ye sainkdon million steps hai.

### Optimal

Parcels badalte nahi, to ek baar taiyaari karo. Unhe sort karke aise blocks me merge karo jo overlap na karein. Har block ke saath usse pehle ke dhake slots ki ginti rakho. `x` tak kitne dhake hain, iske liye `x` ya usse pehle shuru hone wala aakhri block binary search karo, phir uska `x` tak ka hissa jodo. Sawaal me dhaki ginti `b` wali value minus `a - 1` wali value hai.

## Code likho

Input padho, `freeSlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:free-slots-on-the-long-shelf-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: block ka end bade wale ke bajay naye parcel ke end par set karna.

**Fixed data aur bahut saare range sawaal hon to prefix sums lagao, chahe line kitni bhi badi ho.**
