## Samasya

**Disjoint pair swaps ki do raaton me godown sort karne ke tareeke gino.**

```text
Input     Output
4         4
2 1 3 4
```

Length 2 wali cycle ke 2 tareeke hain. Do akeli shelves length 1 ki do cycles hain, unke bhi 2 tareeke: dono akeli, ya judi hui. To 4 plans.

## Samasya samjho

- Ek raat jodon ka set hai jisme koi shelf do baar nahi aati.
- Alag pehli raat alag plan hai, chahe parcels ek jaise hi pahunchein.
- Jawab modulo `1000000007` hai.

> **Note:** Pehli raat chunte hi doosri raat tay ho jaati hai, kyunki use bacha hua kaam theek karna hai.

## Hal tak pahuncho

### Example 1: length 2 ki do cycles

Length 2 ki do cycles me `f(1) = 2` aur `f(2) = 2·2 + 2·1·1 = 6`. Chhe plans: har cycle akeli, 2 × 2 = 4 tareeke, aur dono cycles judi, 2 tareeke.

**Kyun ye example?** Isme dono tarah ke chunaav dikhte hain, akeli cycle aur judi hui do cycles.

### Brute force

Saari mumkin pehli raatein banao aur dekho ki doosri raat kaam khatam kar sakti hai ya nahi. Raaton ki ginti exponential se bhi tez badhti hai, to sirf chhota `n` chalta hai.

### Optimal

Pehli raat ko `A` kaho. Doosri raat bhi jodon ka set tabhi hoti hai jab `A` har cycle ko ulti disha me padhi gayi cycle banaye. To `A` poori cycle ko barabar length ki cycle par bhejta hai, aur do baar lagane par wapas aata hai. Ya to cycle khud par aaine ki tarah jaati hai, `L` aaine, ya length `L` ki do cycles aapas me badalti hain, `L` tareekon se. Length `L` ki `c` cycles me aakhri ko dekho: akeli, `L·f(c-1)`; ya `c - 1` me se ek se judi, `L·(c-1)·f(c-2)`. Lengths independent hain, to multiply karo.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-nights-of-pair-swaps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: judi jodi ke liye ek tareeka, ya `L·L` tareeke ginna. Pehli cycle ki ek shelf kahan gayi, isse sab tay ho jaata hai, to theek `L` tareeke hain.

**Jo chunaav khud ko ulta karta hai wo cheezon ki jodiyan banata hai: akela case aur judi case gino.**
