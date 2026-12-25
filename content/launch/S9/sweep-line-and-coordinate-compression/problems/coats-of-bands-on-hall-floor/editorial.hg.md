## Samasya

**Hall ka wo area batao jis par kam se kam k coats hain, jab har patti poore hall ke aar-paar hai.**

```text
Input      Output
10 6 2 3   30
1 2 7
1 5 10
2 3 6
```

x ke saath ginti 0, 1, 2 ki chaudai 2, 6, 2 hai. y ke saath ginti 0 aur 1 ki lambai 3 aur 3 hai. 2 coats wali chaudai gunaa 6, aur 1 coat wali chaudai gunaa 3: 12 + 18 = 30.

## Samasya samjho

- Type 1 patti sirf x par tiki hai, type 2 sirf y par.
- Bina paint wale margins bhi zaroori hain: doosri direction unhe coats de sakti hai.
- Area 10^18 tak ja sakta hai.

> **Note:** Grid mat banao. 30000 pattiyon par usme karodon cells honge.

## Hal tak pahuncho

### Example 1: ek cross jisme ek patti do baar hai

6 x 4 ka hall lo, k = 2, do type 1 pattiyan dono 0 se 2 tak aur ek type 2 patti 1 se 3 tak. x ke saath: chaudai 4 par ginti 0 aur chaudai 2 par ginti 2. y ke saath: lambai 2 par ginti 0 aur 2 par 1. x ki ginti 2 poori lambai 4 leti hai, area 8. Ginti 0 ko y se 2 chahiye, jo kabhi nahi hota. Jawab 8.

**Kyun ye example?** Ek direction akele k tak pahunchti hai, aur doosri kabhi nahi pahunch sakti.

### Brute force

Hall ko har patti ke sire par cells me kaato aur har cell ki pattiyan gino. Cells n ke square ke saath badhte hain, bahut zyada.

### Optimal

Kisi jagah ke coats A(x) + B(y) hain. To x ke sire sweep karke har i ke liye wo total chaudai nikaalo jahan A, i hai, bina patti wala hissa bhi. y ke liye bhi yahi. y lambaiyon ke suffix sums banao. Har i ke liye i wali chaudai gunaa wo y lambai jodo jahan B kam se kam k - i hai, ya poora H agar i pehle hi k ya zyada ho.

## Code likho

Input padho, `coatArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coats-of-bands-on-hall-floor-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aakhri patti aur saamne wali deewar ke beech ka hissa chhod dena.

**Jab value ek x hisse aur ek y hisse ka jod ho, to dono lines alag hal karo aur gintiyan jodo.**
