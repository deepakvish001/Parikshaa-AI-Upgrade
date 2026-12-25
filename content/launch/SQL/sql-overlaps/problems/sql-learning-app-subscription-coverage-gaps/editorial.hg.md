## Samasya

**Har learner ke liye join se report date tak dinon ke woh saare silsile batane hain jinhe koi subscription cover nahi karti.**

## Samasya samjho

Humse date ranges ke union ke andar ke khali hisse maange gaye hain, ek window ke andar.

> **Note:** Dates yahan shamil hain, isliye 10 ko khatam aur 11 ko shuru hone wale plans ke beech koi khali jagah nahi.

Khula end report date tak chalta hai, baad wale plans bekaar hain, aur overlap se jhoothe gaps nahi banne chahiye.

## Hal tak pahuncho

**Kyun ye example?** 25 din ka plan jiske andar 3 din ka plan hai, aur uske baad ek aur plan: sirf pichhle end se compare karne par chhote plan ke baad ek jhootha gap banega.

Isliye saare pichhle plans ka sabse door wala end yaad rakho. Gap tab hai jab agla start us end se ek din se bhi aage ho.

Pehle plan se pehle aur aakhri plan ke baad wale gaps ka koi padosi nahi hota. Har learner ke do markers jodo: join se ek din pehle ka ek din ka tukda, aur report date ke agle din ka. Ab har gap do tukdon ke beech hai, bina plan wale learner ke liye bhi.

## Code likho

Har end ko `MIN(COALESCE(ends_on, report_date), report_date)` se kaato aur baad mein shuru hone wale plans hatao. Frame `1 PRECEDING` par rukta hai. Doosra tab gap ke har mumkin pehle din ko jaanchta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 ka learner 1: tukde 31 October tak, phir 10, 15 November aur report date tak pahunchte hain. 4 aur 20 tareekh se pehle gaps hain: 3 aur 4 din.

**Time complexity:** `N` tukdon par window sort `O(N log N)` hai. Doosra tareeka har candidate ke liye lookup karta hai aur tez rehne ke liye `learner_id` par index chahta hai.
