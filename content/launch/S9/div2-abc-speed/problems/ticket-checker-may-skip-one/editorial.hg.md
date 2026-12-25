## Samasya

**Zyada se zyada ek ko chhodkar sabko check karne ke kam se kam minute batao.**

```text
Input       Output
4 10        6
12 1 14 9
```

Kram me coaches 1, 9, 12, 14 hain aur checker coach 10 me hai. Coach 1 ke bina 6 minute lagte hain. Coach 14 ke bina 13 minute lagte. To jawab 6 hai.

## Samasya samjho

- `s` shuru wala coach hai, aur `coach` me har passenger ki ek entry hai.
- Ek coach chalne me ek minute lagta hai.
- Ek passenger chhoda ja sakta hai, poora coach nahi.

> **Note:** `lo` se `hi` tak sab visit karne ke liye pehle paas wale sire par jao, phir doosre tak.

## Hal tak pahuncho

### Example 1: sabse door wala jawab nahi

10 se shuru karo, coaches 1, 2, 11, 18. Sabse door coach 1 hai. Uske bina range 2 se 18 ka kharcha 24 hai. Coach 18 ke bina range 1 se 11 ka kharcha 11 hai, jo bahut behtar hai.

**Kyun ye example?** Isse dikhta hai ki sirf start se doori tay nahi karti ki kise chhodna hai.

### Brute force

Baari baari har passenger ko chhodo aur baaki ki range phir nikaalo. 80000 passengers par ye arabon steps hain.

### Optimal

Walk sirf bache hue sabse chhote aur sabse bade coach par depend karta hai: `hi - lo` plus `s` se paas wale sire tak ki doori. Unke beech wale ko chhodne se kuch nahi badalta. To sabse chhota ya sabse bada chhodo. Ek scan me do sabse chhoti aur do sabse badi values rakho, repeats ginte hue, phir dono range me se sasti lo.

## Code likho

Input padho, `fastestCheck` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-checker-may-skip-one-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: pehle repeated coaches hata dena, jisse sire wale coach ke dono passengers chhoot jaate hain.

**Jab sirf sire maayne rakhte hon, to sirf sira hatana faydemand hai.**
