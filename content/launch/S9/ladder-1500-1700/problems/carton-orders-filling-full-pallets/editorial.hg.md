## Samasya

**Har list se ek size ke wo choices gino jinka product k se divide ho.**

```text
Input   Output
3 12    11
2 3 4
2 6 5
1 3 2
```

k = 12 aur lists `2 3 4`, `2 6 5`, `1 3 2` me pehli do lists ke pairs 1, 3, 0, 1, 1, 0, 1, 3 aur 1 cartons allow karte hain. Yaani 11.

## Samasya samjho

- Choice teen positions hai, teen values nahi.
- Sirf product ka `k` se divide hona matter karta hai.
- `k` khud ek bada prime bhi ho sakta hai.

> **Note:** 10^9 tak ke number ke zyada se zyada 1344 divisors hote hain.

## Hal tak pahuncho

### Example 1: chhota k

k = 6, a = 2, 5, b = 1, 3 aur c = 1, 2 lo. a = 2 par baaki ko 3 dena hai: sirf b = 3, dono c ke saath, to 2 choices. a = 5 par baaki ko 6 dena hai: b = 3 aur c = 2, to 1 choice. Total 3.

**Kyun ye example?** Ek list ka member ek prime de sakta hai aur doosra doosra, to factors lists ke paar judte hain.

### Brute force

Har triple test karo. Har list me 100000 sizes par ye 10^15 tests hain.

### Optimal

`x` ka wo factor jo `k` me nahi, kabhi kaam nahi aata, to `x` ko `gcd(x, k)` se badlo. Ye values `k` ke divisors hain, to har value ki positions gino. Har divisor `h` ke liye teesri list ki wo values gino jo `h` ke multiple hain. Pehli do ki values `g1` aur `g2` pehle hi `have = gcd(g1 * g2, k)` de deti hain, to teesri ko `k / have` ka multiple hona hai. `m1 * m2 * multiples[k / have]` jodo. Zyada se zyada 1344 ka square pairs, lagbhag 1.8 million.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:carton-orders-filling-full-pal-run]]

Time complexity O(√k + n log k + D^2 log D), D is the number of divisors of k hai aur extra space O(D) hai.

Aam galti: prime powers jodne ke bajaye g1 aur g2 ka lcm lena, ya teesri value ko theek bacha hissa hona maangna.

**k se divisibility ke liye sirf k ke saath gcd matter karta hai, aur aisi values kam hoti hain.**
