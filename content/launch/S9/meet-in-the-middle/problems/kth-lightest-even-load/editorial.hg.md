## Samasya

**Even parcels wale loads me `k`-th sabse halke load ka wazan batao.**

```text
Input     Output
4 4       8
5 1 3 7
```

Chaar parcels se 8 even loads bante hain. Sort karne par chautha wazan 8 hai, jo do baar aata hai.

## Samasya samjho

- Khaali load gina jaata hai aur hamesha pehla hota hai.
- Alag sets ke barabar wazan alag jagah lete hain.
- Loads karib 537 million ho sakte hain, to unki list nahi ban sakti.

> **Note:** Niyam ke liye sirf parcels ki ginti ka odd ya even hona matter karta hai, poori ginti nahi.

## Hal tak pahuncho

### Example 1: chaar parcels par ek guess

Parcels 2, 9, 4, 6 lo. Pehle aadhe 2, 9 ke even sums 0, 11 aur odd sums 2, 9 hain. Doosre aadhe 4, 6 ke even sums 0, 10 aur odd sums 4, 6 hain. Guess `x = 10`. Even ke saath even se 0 aur 10 milte hain, do loads (11 pehle hi bada hai). Odd ke saath odd se 2+4 aur 2+6, bas, kyunki 9+4 to 13 hai. To 4 loads 10 tak ke hain. `k` 4 ya kam ho to jawab 10 tak hai, warna bada.

**Kyun ye example?** Isse dikhta hai ki bina koi poora load banaye ek guess kaise gina jaata hai.

### Brute force

Har even set banao aur wazan sort karo. 30 parcels me karib 537 million numbers hote hain.

### Optimal

`x` badhne par `x` tak ke even loads ki ginti kabhi ghatti nahi. Isliye wo sabse chhota `x` binary search karo jiske saath kam se kam `k` loads hain. Ginne ke liye parcels ko 15-15 ke do aadhon me baanto aur har aadhe ke sums sorted rakho, even aur odd ginti ke liye alag. Load tabhi even hai jab dono hisson ki parity same ho. Har parity ke liye ek list me upar chalo aur doosri me pointer neeche lao.

## Code likho

Input padho, `kthLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-lightest-even-load-run]]

Time complexity O(2^(n/2) · log S), S is the total weight hai aur extra space O(2^(n/2)) hai.

Aam galti: Koi bhi do aadhe jod dena, ya barabar wazan ko sirf ek baar ginna.

**Bahut badi cheez me k-th chahiye to guess tak ki ginti nikaalo aur guess par search karo.**
