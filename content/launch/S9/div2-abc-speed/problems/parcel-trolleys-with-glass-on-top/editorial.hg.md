## Samasya

**Parcels ki line ko kam se kam trolley loads me kaato jo dono limits aur kaanch ka niyam maanein.**

```text
Input         Output
6 10 3        3
2 3 4 1 1 1
010000
```

Pehli trolley par 2 aur 3 weight aate hain aur kaanch ki wajah se wo ruk jaati hai. Doosri par 4, 1 aur 1, jisse 3 parcel ki limit poori hoti hai. Aakhri parcel ko teesri trolley chahiye.

## Samasya samjho

- Parcels ka kram badal nahi sakta.
- Trolley ki weight limit `W` aur ginti limit `c` hai.
- Kaanch apni trolley band kar deta hai.

> **Note:** `W` se bhaari ek parcel poora kaam namumkin bana deta hai, chahe wo aakhri ho.

## Hal tak pahuncho

### Example 1: kaanch ka niyam

`W = 20`, `c = 3` aur weight 1 ke teen parcel lo jinme pehla kaanch hai. Pehli trolley ek parcel ke baad band ho jaati hai. Baaki do ek trolley par jaate hain. Jawab 2.

**Kyun ye example?** Sirf limits ek trolley allow karti hain, to yahan kaat sirf kaanch ki wajah se hai.

### Brute force

Har position ke liye saari possible aakhri trolleys try karo aur best lo. Ye `n` guna `c` steps tak ho sakta hai.

### Optimal

Greedy se bharo. Trolley jaldi rokne se baad ke liye sirf zyada parcel bachte hain, aur line me pehle se shuru hone wali trolley kabhi baad se shuru hone wali se aage nahi ja sakti. Isliye jab tak parcel weight aur ginti me aata hai aur trolley band nahi, bharte raho. Warna nayi trolley kholo. Load 64-bit number me rakho, kyunki `load + w` 4 arab tak ja sakta hai.

## Code likho

Input padho, `trolleysNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-trolleys-with-glass-on-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total weight ko `W` se divide karna, ya theek `W` wali trolley ko zyada bhari maanna.

**Jab kram tay ho, to har dibba utna bharo jitna niyam allow karein.**
