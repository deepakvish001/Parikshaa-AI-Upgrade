## Samasya

**Kam se kam volunteers chuno taaki baaki har koi unme se kisi se overlap kare.**

```text
Input   Output
5       2
1 3
2 8
5 6
7 9
10 11
```

Duty 1 se 3 sabse pehle khatam hoti hai aur uncovered hai. 3 tak shuru hone wali duties 1 se 3 aur 2 se 8 hain, aur 2 se 8 der se khatam hoti hai. Wo teen aur ko cover karti hai; 10 se 11 ko apna captain chahiye.

## Samasya samjho

- Ek second saanjha hona kaafi hai.
- Captain volunteers me se hai, koi bhi pal nahi.
- Captain khud ko cover karta hai.

> **Note:** Ye time ke pal chunne jaisa nahi hai: ek lamba captain aise logon ko cover kar sakta hai jo aapas me kabhi nahi milte.

## Hal tak pahuncho

### Example 1: pehle se cover hua captain

Duties 1 se 2, 2 se 6, 5 se 20 aur 7 se 8. Pehla captain 2 se 6. Duty 7 se 8 khuli hai; 5 se 20, 8 tak shuru hoti hai aur sabse der tak hai, to wahi chuni jaati hai, halaanki 2 se 6 use cover karta hai. Do captains.

**Kyun ye example?** Agla best captain pehle se covered ho sakta hai.

### Brute force

Volunteers ke saare sets try karo. Ye 2^40000 sets hain.

### Optimal

Sabse pehle khatam hone wala uncovered volunteer j lo. Koi captain use overlap karega hi, to wo captain j ke r tak shuru hota hai. Aise sabme sabse der se khatam hone wala chuno. Wo j ko overlap karta hi hai, kyunki j se pehle khatam nahi hota. Har uncovered volunteer j ke r par ya baad khatam hota hai, to jise doosri choice pakad sakti, yaani jo uske end se pehle shuru hota, wo is bade end se pehle bhi shuru hota hai. To ye choice kabhi buri nahi. Ab chune end tak shuru hone wala har koi covered hai. Do sorted lists aur ek pointer kaafi hain.

## Code likho

Input padho, `fewestCaptains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garba-shifts-fewest-captains-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: agle captain ke liye sirf uncovered volunteers ko allow karna.

**Pehle bina-cover interval ke liye sabse door pahunchne wala helper chuno, chahe wo covered ho.**
