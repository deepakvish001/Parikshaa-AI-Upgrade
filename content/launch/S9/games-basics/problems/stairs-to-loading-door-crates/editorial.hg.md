## Samasya

**Jeetne wali pehli chaal wali sabse chhoti shelf aur khiskane wale crates ki ginti batao.**

```text
Input     Output
4 1       3 1
5 1 7 2
```

d = 1 me shelves 2 aur 4 ginti me hain, XOR 3. Shelf 3 shelf 2 me 1 crate daal kar XOR 0 kar sakti hai, jabki shelf 2 khud nahi.

## Samasya samjho

- Crates sirf door ki taraf, theek `d` shelves khisakte hain.
- Shelf `i` door se `(i - 1) / d` jumps door hai, neeche round karke.
- Chaal matter karne wali shelf me crates daal bhi sakti hai aur nikaal bhi.

> **Note:** Yahan har dher matter nahi karta, aur isi jagah seedha Nim galat hota hai.

## Hal tak pahuncho

### Example 1: ek copy wali chaal

d = 1 aur shelves 0, 3, 3 lo. Shelf 2 ek jump par hai, shelf 3 do jumps par. Agar doosra loader shelf 3 se 2 crates shelf 2 par laaye, tum wahi 2 crates shelf 1 par le jao, aur shelf 2 phir 3 hai.

**Kyun ye example?** Isse dikhta hai ki even shelves ke crates ka jawab hamesha hota hai aur kuch nahi badalta.

### Brute force

Crates ki har arrangement memory ke saath search karo. Kuch hi crates ke baad arrangements bahut badh jaate hain.

### Optimal

Even shelf se chaal copy ho sakti hai, to wo shelves bekaar reserve hain. Odd shelves Nim ke dher jaisi hain: unka XOR `X` nikaalo. `X` 0 ho to koi jeetne wali chaal nahi. Warna shelves upar ki taraf dekho: odd shelf ko `a[i] - (a[i] XOR X)` crates khiskane hain; even shelf ko `(a[i-d] XOR X) - a[i-d]`. Pehla count jo 1 aur `a[i]` ke beech ho, wahi jeetta hai.

## Code likho

Input padho, `winningShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stairs-to-loading-door-crates-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: d 1 se bada hone par shelf number ka odd-even lagana, ya even shelves ki chaalein bhoolna.

**XOR karne se pehle dhundo ki sach me kaunse dher matter karte hain.**
