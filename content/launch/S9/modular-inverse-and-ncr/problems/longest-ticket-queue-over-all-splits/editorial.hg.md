## Samasya

**`S` logon ko `n` counters par baantne ke saare tareekon me sabse lambi queue jodo.**

```text
Input   Output
4 4     89
```

4 counters aur 4 log me 35 pictures hain. Har ek ka sabse bada number jodne par 89 aata hai.

## Samasya samjho

- Picture `n` non-negative integers hain jinka sum `S` hai; order matter karta hai.
- Log ek jaise hain, to `C(S+n-1, n-1)` pictures hain.
- Jawab sum hai, average nahi.

> **Note:** Sabse lambi queue zyada se zyada `S` hai, aur tail sum use haan-na wale sawaalon me badal deta hai.

## Hal tak pahuncho

### Example 1: do counters

`n = 2`, `S = 2` lo. Pictures (0,2), (1,1), (2,0) hain, sabse lambi queues 2, 1, 2. Sum 5.

**Kyun ye example?** (1,1) me dono counters level 1 tak pahunchte hain, to do queues wala correction chahiye.

### Brute force

Har picture banao aur maximum lo. Pictures `C(S+n-1, n-1)` hain, gine nahi ja sakte.

### Optimal

Maximum un levels `t ≥ 1` ki ginti hai jahan koi counter pahunchta hai. To har `t` par wo pictures jodo jahan kisi counter par kam se kam `t` hain. `j` chune counters par kam se kam `t` ho to `j·t` log hatao aur baaki baanto: `C(S - j·t + n - 1, n - 1)`. Inclusion-exclusion aage `(-1)^(j+1) C(n, j)` deta hai. Loops badlo: har `j` ke liye `S-j, S-2j, ...` ke free counts jodo. Kul terms lagbhag `S ln S` hain.

## Code likho

Input padho, `totalLongest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-ticket-queue-over-all-run]]

Time complexity O(S log S + n) hai aur extra space O(n + S) hai.

Aam galti: har counter ko alag ginke ruk jaana, jisse do lambi queues wali pictures do baar ginti hain.

**Maximum ko level-by-level jodo, aur harmonic sum ise tez rakhta hai.**
