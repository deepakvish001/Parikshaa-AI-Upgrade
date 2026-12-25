## Samasya

**k alag sahi berths mark karo jinka total s ho, ya batao ki aisa set nahi hai.**

```text
Input      Output
8 3 12 4   1 3 8
```

4 ke upar se ek aur neeche se do berth lene par 8 se 13 tak sum bante hain, aur 12 isme hai.

## Samasya samjho

- Berth numbers sab alag hain aur kabhi `b` nahi.
- Theek `k` berths lagte hain.
- Koi bhi sahi set accept hai.

> **Note:** Toota berth do poore blocks chhodta hai, 1 se b - 1 aur b + 1 se n.

## Hal tak pahuncho

### Example 1: sum jise upar wale block ki zaroorat hai

n = 7, k = 2, b = 4, s = 8 lo. 4 ke upar se koi na ho to sabse bada sum 2 + 3 = 5. Ek ho to sum 6 se 10 tak. 1 aur 5 se shuru karo, 5 ko 2 badhakar 7 karo. Set 1, 7 ka sum 8 hai.

**Kyun ye example?** Pehla t fail hota hai, to code ko agla t try karna padta hai.

### Brute force

k berths ka har set try karo. k jab n / 2 ke paas ho to sets ki ginti bahut badi hai.

### Optimal

Ek poore block me c alag numbers sabse chhote se sabse bade tak har sum bana sakte hain, kyunki ek number ko 1 karke badha sakte ho. To b ke upar t aur neeche k - t lene par totals bhi ek range hain, jiske ends formula se milte hain. Har t try karo. s fit ho to sabse chhote set se shuru karo. Sabse bade number ko jitna ho sake upar le jao, phir agle ko, pehle upar wale block me phir neeche wale me. Numbers alag hi rehte hain.

## Code likho

Input padho, `pickBerths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quota-berths-with-one-broken-run]]

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: saare berths sahi maan kar solve karna aur phir b ko ek khiska dena. Sum badal jaata hai.

**Number line me ek chhed use do aasaan blocks me baant deta hai.**
