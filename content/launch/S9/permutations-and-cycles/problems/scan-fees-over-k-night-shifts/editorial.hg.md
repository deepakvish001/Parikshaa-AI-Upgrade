## Samasya

**Har parcel ke liye k raaton me jin shelves par wo pahunchta hai unki fees jodo.**

```text
Input         Output
5 4           8 9 7 60 60
2 3 1 5 4
1 2 3 10 20
```

Teen wali ring ke parcels 6 ka ek poora chakkar aur ek aur arrival karte hain. Do wali ring ke parcels 30 ke do poore chakkar karte hain.

## Samasya samjho

- `p[u]` shelf `u` par khade parcel ki agli shelf hai.
- Fee pahunchne par katti hai, to raat 0 par start ki fee nahi.
- Totals 10^12 tak jaate hain, to 64 bits lo.

> **Note:** `k` 10^9 tak ho sakta hai, to raatein simulate karna mumkin nahi.

## Hal tak pahuncho

### Example 1: chaar ki ring

Ek ring me kram se fees 2, 5, 1, 4 hain aur parcel fee 2 wali shelf se shuru karta hai. k = 10 lo. Do poore chakkar 24 ke hain. Do raatein bachi: wo fee 5 aur 1 wali shelves par pahunchta hai. Total 30.

**Kyun ye example?** Isse jawab ke wahi do hisse dikhte hain jo method nikalta hai.

### Brute force

Har parcel ke liye har raat simulate karo. Ye n guna k hai, 5 · 10^13 steps tak.

### Optimal

Har parcel permutation ki apni ring me rehta hai aur ring ki length jitni raaton me dohrata hai. To `rounds = k / size` aur `rest = k mod size` lo. Chakkar ka kharch `rounds` guna ring ka sum hai. Baaki hissa ring ke kram me start ke theek baad wali `rest` shelves hain. Ring ko do baar likho aur prefix sums lo; phir wo tukda ek subtraction hai, chahe ant ke paar jaaye. Har ring ek hi baar handle hoti hai, to kaam linear hai. Baaki shelves ek ek karke chalna kaafi nahi, kyunki 50000 ki ek ring use quadratic bana deti hai.

## Code likho

Input padho, `totalFees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scan-fees-over-k-night-shifts-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bache hue tukde ko list ke ant par rok dena.

**Ring me k steps matlab poore chakkar plus ek chhota tukda.**
