## Samasya

**Wo chain batao jise hatane se LCM sabse zyada guna ghate, aur wo factor bhi.**

```text
Input   Output
3       3 5
4 6 5
```

4, 6 aur 5 ka LCM 60 hai. 5 hatane par 12 bachta hai, jo 5 guna chhota hai, kisi aur se zyada.

## Samasya samjho

- `a_i` chain `i` ka period hai, numbering 1 se.
- Print hone wali value `T / T'` hai, khud LCM nahi.
- Jab hatayi chain zaroori nahi thi, to value 1 hai.

> **Note:** LCM khud kisi normal number type me nahi aata. Ratio chhota hota hai.

## Hal tak pahuncho

### Example 1: do ki teen powers aur ek teen

8, 4, 2 aur 3 lo. Prime 2 ki sabse badi power 8 hai aur doosri 4. Prime 3 ki 3 aur 1. Chain 1 se 8 / 4 = 2 aur chain 4 se 3 milta hai. To chain 4 cancel hogi.

**Kyun ye example?** Sabse bada period best nahi hai, kyunki doosri chain uski zyadatar power cover karti hai.

### Brute force

Har chain ke liye baaki chains ka LCM nikaalo. Ye bahut bade numbers par karib `n^2` steps hain.

### Optimal

LCM har prime ki sabse badi power leta hai. Chain `x` hatane se prime tabhi ghatta hai jab sirf `x` ke paas wo sabse badi power ho, aur tab wo doosri sabse badi par aata hai. To har prime ki dono powers rakho, 1 matlab gayab. Do chains ke paas sabse badi ho to dono values barabar hoti hain aur ratio 1 hai. Har chain ke liye un primes par `first / second` multiply karo jahan uski power `first` ke barabar hai. Product `x` ko divide karta hai, to `int` me aata hai. Smallest prime factor sieve se powers jaldi milti hain.

## Code likho

Input padho, `dropOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cancel-one-cracker-chain-rhyth-run]]

Time complexity O(V log log V + n log V) hai aur extra space O(V) hai.

Aam galti: doosri sabse badi power bhool jaana, ya barabar sabse badi powers ko aise ginna jaise ek hi chain ke paas ho.

**"Ek hatao aur maximum phir nikaalo" me do best values rakho.**
