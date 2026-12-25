## Samasya

**Sabse zyada taakat wala group chuno jo na weight limit paar kare na roti limit.**

```text
Input     Output
4 10 10   17
6 3 9
4 6 8
5 5 7
3 2 4
```

Pehle do pahalwan weight limit ke 10 gram aur 10 me se 9 roti lete hain, aur koi aur fit hone wala group zyada taakatvar nahi.

## Samasya samjho

- Dono limits ek saath poori honi chahiye.
- Khaali group allowed hai.
- Totals ko 64-bit integers chahiye.

> **Note:** Limits bahut badi hain, to weight par table namumkin hai. Pahalwanon ki chhoti ginti hi ek sahara hai.

## Hal tak pahuncho

### Example 1: do halves jinhe ek doosre ki zarurat hai

Pehle half me pahalwan (3, 2, 5) aur (4, 4, 6), doosre me (2, 5, 4) aur (5, 1, 7) rakho, limits 8 aur 6. Pehla pahalwan weight 5 aur 4 roti chhodta hai, to saathi (5, 1, 7) fit hota hai aur 12 deta hai.

**Kyun ye example?** Doosra saathi halka to hai par zyada khata hai, isliye dono limits saath me dekhni padti hain.

### Brute force

Saare groups try karo. 32 pahalwanon ke lagbhag 4 billion groups hain, jo time limit se bahut bahar hai.

### Optimal

Har half ke zyada se zyada 2^16 groups hain. Pehle half ke weight w aur roti r wale group ke liye doosre half me weight W - w tak aur roti R - r tak wale groups me best strength chahiye. Ye do bounds wala sawaal hai. Pehle half ke groups sabse bhaari se sabse halke tak lo, to bacha weight sirf badhta hai. Jab badhe, naye allowed groups ko roti ke kram wale Fenwick tree me daalo jo maximum rakhta hai. Phir R - r tak ka prefix maximum poochho. Merge karke list banane se wo weight se sorted rehti hai.

## Code likho

Input padho, `bestStrength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:truck-team-weight-and-rotis-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: weight se sort karke ek hi running maximum rakhna, jo rotis bhool jata hai.

**Aadha karo, ek bound par sort karo, aur doosra data structure ko sambhalne do.**
