## Samasya

**₹50 ke `a` aur ₹100 ke `b` notes ke wo orders gino jinme drawer na khali ho na overflow.**

```text
Input     Output
3 3 0 1   1
```

Ek note ki jagah aur shuru me koi note nahi, to pehle ₹50 aana chahiye aur phir dono baari-baari. Isliye ek hi order hai.

## Samasya samjho

- `s` shuru me ₹50 notes ki ginti hai, `c` jagah.
- ₹50 wala count ek upar karta hai, ₹100 wala ek neeche.
- Aakhri count `s + a - b` hai; agar `0..c` ke bahar ho to jawab 0.

> **Note:** Jagah ki limit na ho to ye aam ballot idea hai. Doosri limit ise do lines ke beech ki walk bana deti hai.

## Hal tak pahuncho

### Example 1: do ki jagah wala chhota drawer

`a = 2`, `b = 2`, `s = 0`, `c = 2` lo. Count 0 se shuru hai, to pehla aadmi ₹50 dega. Chalne wale orders 50,100,50,100 aur 50,50,100,100 hain. To 2 hain.

**Kyun ye example?** Is example me drawer neeche aur upar dono limits tak jaata hai, isliye dono limits ka asar hai.

### Brute force

Drawer ke har count ke liye orders ki ginti rakho. Cost `O((a+b)·c)` hai, yahan lagbhag 10^10.

### Optimal

Count ko ek walk maano jise `-1` aur `c+1` levels se bachna hai. `s + a - b` par khatam hone wali saari walks `C(n, a)` hain, `n = a + b`. Mana level chhoone wali walk ko us line me mirror karo, wo doosre end wali walk ban jaati hai. Dono lines par baari-baari ye karne se sab integers `k` par `sum C(n, a + k(c+2)) - sum C(n, b - s - 1 + k(c+2))` aata hai. Sirf `0..n` wale index ginte hain, to har side par lagbhag `n/(c+2)` terms hain.

## Code likho

Input padho, `countQueues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-drawer-fifty-notes-both-run]]

Time complexity O(a + b + log MOD) hai aur extra space O(a + b) hai.

Aam galti: har line ke liye sirf ek mirror ghatana. Tab dono lines chhoone wali walk do baar hat jaati hai.

**Do deewarein matlab badalte signs ke saath baar-baar mirror, `c + 2` ke steps me.**
