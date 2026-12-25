## Samasya

**Diyon ki sabse lambi ladder batao jisme har step ek prime se guna ho, bas zyada se zyada ek step do primes ka ho.**

```text
Input       Output
4           3
60 3 12 2
```

Diye 2, 12 aur 60 ek ladder banate hain: 12, 2 ka 6 guna hai, yaani do primes, aur 60, 12 ka ek prime guna hai. Chaar wali koi ladder nahi banti.

## Samasya samjho

- Input ka order matter nahi karta, sirf ye ki kaunse numbers maujood hain.
- Bade step ke dono primes ek hi prime ho sakte hain.
- Bada step ek baar use ho sakta hai ya bilkul nahi.

> **Note:** Saare numbers alag hain, isliye ratio 1 nahi ho sakta aur ladder hamesha upar hi chadhti hai.

## Hal tak pahuncho

### Example 1: powers aur ek gap

Diye 1, 3, 12, 24 lo. Diye 1 ki length 1 hai. Diya 3, 1 ka 3 guna hai, to dono table me 2. Diya 12, 3 ka 4 guna hai, yaani do primes, to sirf bade step wali table badhkar 3 hoti hai. Diya 24, 12 ka 2 guna hai, to wo table 4 deti hai.

**Kyun ye example?** Isse dikhta hai ki bada step use hone ke baad wali state upar tak jaani chahiye.

### Brute force

Numbers sort karo aur har chhote number ko neeche wala diya maan kar dekho. 100000 diyon par ye karib 5 billion pairs hain.

### Optimal

`x` ke neeche sirf `x / p` ho sakta hai jahan `p`, `x` ka prime hai, ya bada step yahan lage to `x / (p · q)`. Das lakh tak ke number me zyada se zyada 7 alag primes hote hain, to ye list bahut chhoti hai. Smallest prime factor sieve se primes jaldi milte hain. Bina bade step wali ladder ke liye `plain[x]` aur zyada se zyada ek wali ke liye `skip[x]` rakho. Chhote se bade bharo.

## Code likho

Input padho, `longestLadder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diya-ladder-one-missing-rung-run]]

Time complexity O(A log log A + n · w^2), w is the number of different primes of a value (at most 7) hai aur extra space O(A) hai.

Aam galti: sirf alag `p` aur `q` lena, ya bhool jaana ki `skip[x]` ko `skip[x / p]` se bhi badhna hai.

**Jab chain ke step prime factors hon, to har pair dekhne ke bajaye har number se neeche ki taraf dekho.**
