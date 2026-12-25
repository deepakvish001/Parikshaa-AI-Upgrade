## Samasya

**Wo seatings gino jinme theek `k` reserved passengers apni berth par hon, modulo `1000000007`.**

```text
Input     Output
3 4 3 0   11
```

Teeno passengers reserved hain aur koi sahi nahi hona chahiye. 24 seatings me se wo ghatao jinme ek chuna hua sahi hai, do wale wapas jodo, aur teen wale ghatao. Result 11 hai.

## Samasya samjho

- `b` berths ki ginti hai, `n` passengers ki.
- Sirf passengers `1` se `m` tak "sahi" ho sakte hain, apne number wali berth par.
- `k` sahi logon ki exact ginti hai, minimum nahi.

> **Note:** Bina reservation wale log aur khali berths ginti kaafi badal dete hain: galat reserved passenger koi bhi free berth le sakta hai.

## Hal tak pahuncho

### Example 1: do reserved log aur ek khali berth

2 passengers lo, dono reserved, 3 berths aur `k = 0`. Kul 6 seatings hain. Passenger 1 unme se 2 me sahi hai, passenger 2 bhi 2 me, aur dono 1 me. To 6 - 2 - 2 + 1 = 3 seatings me koi sahi nahi.

**Kyun ye example?** Khali berth aam "sab aapas me badlein" wale case se zyada azaadi deti hai, isliye aam derangement numbers yahan kaam nahi karte.

### Brute force

Har seating try karo aur sahi log gino. Seatings `b! / (b-n)!` hain, jo lagbhag 10 passengers ke baad namumkin hai.

### Optimal

`k` sahi passengers `C(m,k)` tareekon se chuno. Baaki `r = m - k` reserved me se `i` ko bhi sahi fix karo. Phir `n - k - i` log `b - k - i` berths me se alag-alag lete hain, yaani `(b-k-i)! / (b-n)!` tareeke. Inclusion-exclusion kehta hai: ise `C(r,i)` se guna karke even `i` par jodo, odd `i` par ghatao. Factorials aur inverse factorials se har term O(1) me aata hai.

## Code likho

Input padho, `countSeatings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reserved-passengers-own-berth-run]]

Time complexity O(b + log MOD) hai aur extra space O(b) hai.

Aam galti: `m - k` logon ka derangement number use karna. Wo maanta hai ki galat log sirf ek doosre ki berth le sakte hain.

**Kuch ko sahi fix karo, baaki ko khula gino, aur badalte signs se overlap theek karo.**
