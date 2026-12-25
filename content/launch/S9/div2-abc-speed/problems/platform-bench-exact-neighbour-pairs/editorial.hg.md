## Samasya

**`k` passengers aur theek `p` padosi jodiyon wala seating plan likho, ya batao ki nahi ban sakta.**

```text
Input   Output
7 5 2   1110101
```

5 passengers aur 2 jodiyon me 3 groups bante hain. Plan `1110101` me 3 ka ek group aur 1 ke do group hain, to theek 2 jodiyan hain.

## Samasya samjho

- `n` seats, `k` passengers, aur `p` jodiyan jo theek utni honi chahiye.
- Lagataar teen log 2 jodiyan ginte hain.
- Koi bhi sahi plan maana jayega.

> **Note:** `s` logon ke group ke andar `s - 1` jodiyan hoti hain.

## Hal tak pahuncho

### Example 1: jab fit nahi hota

6 seats, 4 passengers aur 0 jodiyan lo. Sabko akele baithna hai, to 4 logon ke beech 3 khaali seats chahiye, kul 7. Jawab `-1`.

**Kyun ye example?** Yahan passengers ki ginti theek hai, sirf gaps fit nahi hote.

### Brute force

`n` zero-one ki har string try karo. Aisi 2 ki power `n` strings hain, 20 seats ke aage namumkin.

### Optimal

Passengers groups banate hain. `k` log `b` groups me hon to jodiyan `k - b` hain, to `b = k - p`. Har group me kam se kam ek insaan, isliye `p` zyada se zyada `k - 1`. Groups ke beech `b - 1` khaali seats, to `k + b - 1` zyada se zyada `n` hona chahiye. Phir `p + 1` log saath baithao, har bache insaan ke liye `01` jodo, aur baaki `0` se bharo. `k` 0 ho to sirf `p = 0` chalta hai.

## Code likho

Input padho, `seatPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:platform-bench-exact-neighbour-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: zero passengers wala case bhool jaana, ya gaps fit hote hain ya nahi ye check na karna.

**Pehle theek shart dhoondo, phir use poora karne wali sabse seedhi string banao.**
