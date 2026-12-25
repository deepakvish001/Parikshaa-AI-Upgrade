## Samasya

**Har recipe pair ke liye family tree me unke beech ke kadam batao.**

```text
Input   Output
3       4
20 30   4
12 18   1
7 1
```

20 aur 30 recipe 5 par milte hain, dono se do kadam upar, to jawab 4 hai.

## Samasya samjho

- `q` ke baad ki har line ek alag pair hai.
- Kadam tree me upar ya neeche ho sakta hai.
- Barabar recipes ke liye 0 kadam.

> **Note:** Tree me do nodes ka raasta unke lowest common ancestor tak upar jaata hai aur phir neeche aata hai.

## Hal tak pahuncho

### Example 1: 7 ke do multiples

28 aur 42 lo. 28 ka raasta 28, 14, 7, 1 hai. 42 ka 42, 21, 7, 1. Ye pehli baar 7 par milte hain, dono se do kadam, to jawab 4.

**Kyun ye example?** Inka gcd 14 hai, par 14 to 42 ke raaste par hai hi nahi. Milne ki jagah gcd nahi hai.

### Brute force

Dono raaste banao, har sabse chhota prime 2, 3, 4 aazma kar nikaalo, aur pehli saajhi recipe dhoondho. Bade prime me karib das lakh koshishein lagti hain, to 50000 pairs ke liye bahut slow.

### Optimal

`10^6` tak har number ka smallest prime factor ek baar sieve se nikaalo, to ek raasta zyada se zyada 20 tez divisions ka hai. Upar jaate hue primes chhote se bade hatte hain. Isliye 1 se neeche aate hue wo bade se chhote judte hain. Do nodes ke raaste upar se wahin tak saajhe hain jahan tak sabse bade prime se likhi factor lists milti hain. Pehle farq par ruk jao. Lambaiyan `n` aur `m` hon aur `s` factors saajhe hon, to jawab `n + m - 2 * s` hai.

## Code likho

Input padho, `treeDistance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:halwai-family-tree-recipe-dist-run]]

Time complexity O(V log log V + q log V) hai aur extra space O(V) hai.

Aam galti: `gcd(a, b)` ko common ancestor maan lena, ya lists ko sabse chhote prime se milaana.

**Factor tree me compare karne se pehle pehchano ki factor list ka kaunsa sira jad hai.**
