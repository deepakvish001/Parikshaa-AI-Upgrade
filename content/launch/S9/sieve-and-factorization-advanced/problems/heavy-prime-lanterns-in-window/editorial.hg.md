## Samasya

**L se R tak wo numbers gino jinka sabse bada prime factor unke square root se bada ho.**

```text
Input   Output
8 12    2
```

8 se 12 me sirf 10, prime 5 ke saath, aur 11, jo khud prime hai, test pass karte hain.

## Samasya samjho

- Window zyada se zyada `2·10^5` numbers ki hai, chahe numbers `10^12` tak jaayen.
- Bhaari ke liye strict `p · p > x` chahiye.
- `1` kabhi bhaari nahi.

> **Note:** Kisi number me square root se bada zyada se zyada ek prime ho sakta hai, kyunki do ka product number se bada ho jaata.

## Hal tak pahuncho

### Example 1: 20 ke paas ki window

20 se 22 lo. 20 me primes 2 aur 5 hain, 25 > 20, bhaari. 21 = 3 · 7 aur 49 > 21, bhaari. 22 = 2 · 11, bhaari. Ginti 3.

**Kyun ye example?** Teeno me bada prime do factors me se ek hai, yaani number ka prime hona zaroori nahi.

### Brute force

Har number ko uske square root tak trial division se factorize karo. `2·10^5` numbers me har ek par `10^6` steps.

### Optimal

`10^12` tak ke number ke composite hisse me `10^6` tak ka prime hota hai. Wo primes ek baar sieve karo. Har prime ke sirf window ke andar wale multiples dekho, pehle wale se shuru karke, use us number ka latest prime likho aur uski saari copies divide kar do. Primes badhte kram me aate hain, to aakhri likha hua sabse bada chhota prime hai. Bacha hua 1 ya sieve limit se bada ek prime hai, aur tab wahi sabse bada hai. Uske square ko `x` se overflow ke bina `p > x / p` se jaancho.

## Code likho

Input padho, `heavyCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heavy-prime-lanterns-in-window-run]]

Time complexity O(sqrt(R) + (R − L) log log R) hai aur extra space O(sqrt(R) + R − L) hai.

Aam galti: sirf bache hue number ko dekhna. Bahut se numbers ka bada prime khud sieve wale primes me hota hai, aur wo chhoot jaata hai.

**Bade numbers ki chhoti window ko sirf square root tak ke primes chahiye.**
