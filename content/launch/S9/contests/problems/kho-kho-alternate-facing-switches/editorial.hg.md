## Samasya

**k door wali jagahon ke kam se kam swaps se row ko alternate banao.**

```text
Input   Output
5 1     1
RRLLR
```

Target RLRLR ke liye jagah 2 ka R jagah 3 par jaana chahiye, ek switch. LRLRL ko sirf do R chahiye, par teen hain.

## Samasya samjho

- Do same letters ka switch kuch nahi karta.
- Alternate rows sirf do hain.
- Letter apni jagah ka k se remainder nahi badalta.

> **Note:** k even ho to poora group ek hi parity ki jagahon par hota hai, to kaam ka kuch nahi hil sakta.

## Hal tak pahuncho

### Example 1: step 3

n = 6, k = 3, row LRRRLL. Groups: jagah 1 aur 4 me L, R; 2 aur 5 me R, L; 3 aur 6 me R, L. Target LRLRLR ko L, R; R, L; L, R chahiye. Sirf teesra group alag hai, to 1 switch.

**Kyun ye example?** Isse dikhta hai ki har group apne aap solve hota hai.

### Brute force

Switches se banne wali saari rows dhoondho. Wo exponentially zyada hain.

### Optimal

Jagahon ko k se remainder ke hisaab se baanto. Ek group ke andar switch padosi swap hai. To group me R utne hi hone chahiye jitne target me, aur cost group par chalkar milta hai: har jagah ke baad dikhe aur chahiye R ka absolute antar jodo. Dono targets try karo aur chhota valid cost lo.

## Code likho

Input padho, `minSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-alternate-facing-switc-run]]

Time complexity O(n + k) hai aur extra space O(k) hai.

Aam galti: sirf total R ki ginti check karna, har group ki nahi.

**Pehle dhoondho ki move kya kabhi nahi badal sakta.**
