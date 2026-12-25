## Samasya

**Har urgent patient ko kam se kam swaps me uske bed par pahunchao.**

```text
Input       Output
5 3         2
2 3 1 5 4
1 4 5
```

Teen beds ki pehli loop me ek urgent patient hai, cost 1. Do beds wali loop me do urgent patients hain, cost bhi 1. Total 2.

## Samasya samjho

- `to[i]` us patient ka ghar hai jo abhi bed `i` par leta hai.
- Urgent list me abhi wale beds hain, ghar nahi.
- Jo urgent nahi wo galat bed par reh sakte hain.

> **Note:** Jo patient pehle se ghar par hai wo length 1 ki loop hai aur uski cost zero hai.

## Hal tak pahuncho

### Example 1: chaar beds ka ek ring

`to` = 2, 3, 4, 1 lo aur urgent beds 1 aur 3. Length 4 ki ek loop hai jisme 2 urgent patients hain, to 2 swaps: har urgent patient ko alag se ghar bhejo.

**Kyun ye example?** Baaki do patients aapas me badle ya galat reh jaate hain, jo allowed hai. Poora ring theek karne me 3 lagte.

### Brute force

Saare swaps level by level try karo jab tak condition poori na ho. Arrangements n! ki tarah badhte hain, isliye ye sirf chhote wards par chalta hai.

### Optimal

Ek bed se homes follow karo jab tak wapas na aao. Ye ek cycle hai, aur uske andar ka swap ek patient ko ghar bhejta hai aur chhoti cycle chhodta hai. Length L ki cycle me c urgent hon to c swaps kaafi hain. Koi swap do ko ghar nahi bhejta, siwaay cycle ke aakhri swap ke, jo dono ko bhejta hai. Ye bachat tabhi milti hai jab cycle me sab urgent hon, yaani L - 1. To har cycle ki cost min(c, L - 1) hai.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:only-urgent-beds-need-fixing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har urgent patient ke liye ek swap ginna, jo poori urgent cycle me ek zyada hai.

**Permutation me cycle by cycle socho, aur dekho ki cycle ka aakhri swap kya karta hai.**
