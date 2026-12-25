## Samasya

**Sabse zyada total points wale athletes chuno jinme har ek ko uske do prizes me se ek mil sake.**

```text
Input    Output
5 4      110
50 1 2
40 1 2
30 1 2
20 3 3
10 3 3
```

Sample 1 me teen athletes prize 1 aur 2 baantte hain, to sabse kamzor, 30 wala, bahar rehta hai. Total 50 + 40 + 20 = 110 hai.

## Samasya samjho

- Har athlete prize `a` aur `b` ke beech ek edge hai; `a = b` ek loop hai.
- Set ko serve karna matlab har edge ko uska ek sira dena, sab alag.
- Ye tabhi mumkin hai jab har jude group me edges, nodes se zyada na hon.

> **Note:** Jis group me edges nodes se kam hain wo tree hai aur usme ek prize khaali hai. Barabar ginti wala group full hai: usme ek cycle hai aur har prize liya ja chuka hai.

## Hal tak pahuncho

### Example 1: ek chain jo khud par band hoti hai

Prizes 1, 2, 3 aur athletes (7, 1-2), (6, 2-3), (5, 3-1), (4, 1-2). Pehle do teeno prizes ko ek khule group me jodte hain. Teesra cycle band karta hai, to group full ho jaata hai. Chautha full group ke andar hai, to mana. Total 18 hai.

**Kyun ye example?** Isse dikhta hai ki ek cycle chal sakti hai: seedha spanning forest teesre athlete ko bhi mana kar deta.

### Brute force

Athletes ek ek karke jodte hue diye gaye prizes ke har set ko rakho. Ye har prize par dugna hota hai, to 20 prizes ke aaspaas ruk jaata hai.

### Optimal

Serve ho sakne wale sets independent sets jaisa vyavhaar karte hain, isliye zyada points pehle lena safe hai. Har athlete ke dono prizes ke group dhundo. Same group: full na ho tabhi lo, phir full mark karo. Alag groups: dono full na hon to lo, merge karo, aur koi ek full tha to naya group full hai.

## Code likho

Input padho, `bestPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:prize-day-two-wishes-most-poin-run]]

Time complexity O(n log n) hai aur extra space O(n + m) hai.

Aam galti: do full groups ko merge karna. Unme edges pehle hi nodes ke barabar hain, to ek aur athlete nahi aa sakta.

**Har insaan ki do pasand matlab graph, aur har component me zyada se zyada ek cycle.**
