## Samasya

**Wo seatings gino jinme theek `k` passengers apni berth ya agli berth par hain.**

```text
Input   Output
4 0     3
```

`n = 4` aur `k = 0` me `j` par sum 24 - 42 + 30 - 10 + 1 = 3 hai.

## Samasya samjho

- Passenger `i` berth `i` ya `i + 1` par paas hai.
- Passenger `n` sirf berth `n` par paas hai.
- `k` exact hai, to zyada paas wale log wali seatings nahi ginti.

> **Note:** Ache cells independent nahi hain: do cells ka passenger ya berth same ho sakta hai.

## Hal tak pahuncho

### Example 1: do berths

`n = 2` lo. Do seatings hain: (1,2), jisme dono paas hain, aur (2,1), jisme sirf passenger 1 berth 2 par paas hai. To `k = 1` par 1, `k = 2` par 1 aur `k = 0` par 0.

**Kyun ye example?** Do berths me teen ache cells hain, aur chain abhi se dikhti hai.

### Brute force

Saari `n!` seatings try karo. Lagbhag 12 berths par ye namumkin ho jaata hai.

### Optimal

Ache cells ko `(1,1), (1,2), (2,2), (2,3), ..., (n,n)` likho. Do cells tabhi takraate hain jab wo is list me padosi hon. To `j` cells fix karna matlab `2n - 1` me se `j` non-padosi items chunna, yaani `C(2n - j, j)` tareeke. Baaki `n - j` log khali berths `(n - j)!` tareekon se lete hain. Isse `t` paas wale logon wali seating `C(t, j)` baar ginti hai. To theek `k` ka jawab `j ≥ k` par `(-1)^(j-k) C(j,k) C(2n-j, j) (n-j)!` ka sum hai.

## Code likho

Input padho, `countClose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:berth-own-or-next-exact-count-run]]

Time complexity O(n + log MOD) hai aur extra space O(n) hai.

Aam galti: `2n - 1` me se `j` cells azaadi se chunna, jisse ek passenger do berths par aa jaata hai.

**Ek chain wale forbidden cells ek binomial dete hain, aur signs "kam se kam" ko "theek" bana dete hain.**
