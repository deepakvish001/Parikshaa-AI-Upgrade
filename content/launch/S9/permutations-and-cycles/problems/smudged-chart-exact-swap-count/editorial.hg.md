## Samasya

**Har m ke liye batao ki zeros ki kisi filling ko theek m swaps me sort kar sakte hain ya nahi.**

```text
Input         Output
6 3           0 1 1
2 1 0 5 0 0
1 2 5
```

Ek ring band hai aur teen chains khuli hain. Har chain ko alag band karne par 4 rings aur 2 swaps; do chains jodne par 3 swaps.

## Samasya samjho

- Zero matlab entry pata nahi.
- Saare numbers alag hone chahiye.
- Swap do alag shelves par hi hota hai, to use khaali nahi chhod sakte.

> **Note:** Swaps ek ek karke barbaad nahi hote, sirf jode me.

## Hal tak pahuncho

### Example 1: do chains

4 shelves lo jisme p = 2, 0, 4, 0 hai. Do chains hain, 1 se 2 aur 3 se 4. Har ek ko alag band karo: do rings, 2 swaps. Dono ko ek ring me jodo: 3 swaps. To 2, 3 aur har bada m chalta hai, par 1 nahi.

**Kyun ye example?** Isse dikhta hai ki parity kahan chuni ja sakti hai.

### Brute force

Zeros ki har filling try karo aur har ek ke swaps gino. Fillings ki ginti factorial hai.

### Optimal

C rings wale poore chart ko n - C swaps chahiye, aur har swap permutation ki parity badalta hai, to theek m tab chalta hai jab m ≥ n - C ho aur parity same ho. Pata entries band rings aur khuli chains banati hain, aur har chain ek zero par khatam hoti hai, to z chains hain. Har chain ko alag band karne se sabse zyada rings, c + z, aur sabse kam swaps milte hain. z ≥ 2 ho to do chains jodne se ek ring kam hoti hai, yaani ek swap zyada aur doosri parity. To n - c - z se har m chalta hai. z ≤ 1 ho to filling tay hai, aur sirf same parity chalti hai.

## Code likho

Input padho, `canFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-chart-exact-swap-count-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: parity bhool jaana, ya do chains khuli hone par bhi use maangna.

**Do khuli chains parity chunne ki azaadi deti hain.**
