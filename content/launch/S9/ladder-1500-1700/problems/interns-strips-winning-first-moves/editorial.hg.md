## Samasya

**Wo first moves gino jinke baad chalne wala phir bhi jeetta hai.**

```text
Input     Output
4 3       4
5 2 4 4
```

5, 2, 4 aur 4 ko 4 se divide karne par remainders 1, 2, 0 aur 0 aate hain, xor 3. Strips ko remainders 2, 1, 3 aur 3 chahiye, aur sab wahan pahunch sakti hain, to 4 winning moves hain.

## Samasya samjho

- Ek move ek strip se 1 se `k` tablets nikaalta hai.
- Jis player ke paas move nahi, wo haarta hai.
- Do moves alag hain agar strip ya number alag ho.

> **Note:** Ek strip tabhi haarne wali hai jab uska size k + 1 ka multiple ho, kyunki k + 1 ka block hamesha poora kar sakte ho.

## Hal tak pahuncho

### Example 1: ek move jo remainder badha deta hai

k = 3 aur strips 5, 2, 4 lo. Remainders 1, 2, 0 hain aur xor 3. Strip 4 ko remainder 3 chahiye. 1 tablet nikaalne par 3 bachti hain, to kaam ho gaya, chahe 3, 0 se bada hai.

**Kyun ye example?** Isse dikhta hai ki naya remainder purane se bada ho sakta hai, jo simple Nim me kabhi nahi hota.

### Brute force

Har position ko saare moves try karke solve karo. Asli limits par positions bahut zyada hain.

### Optimal

Har strip ki value uska remainder mod k + 1 hai, aur strips xor se judti hain. Total xor 0 ho to jawab 0 hai. Warna strip i ko remainder want = now xor total chahiye. want chhota ho to farak nikaal do. want bada ho par k tak ho, to neeche wale block me kudna padega, jiske liye strip me k se zyada tablets chahiye. Har strip zyada se zyada ek move deti hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:interns-strips-winning-first-m-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: sirf wahi strips ginna jahan chahiye wala remainder abhi wale se chhota ho.

**Repeat hone wale blocks wale game me block ki seema paar karne wala move zaroor check karo.**
