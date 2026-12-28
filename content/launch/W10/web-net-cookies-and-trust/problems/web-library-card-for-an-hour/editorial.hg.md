## Samasya

**Har dikhaye gaye id ke liye batao session kiska hai, agar wo ab bhi chal raha hai.**

```text
Input                 Output
9 100 250             asha
login 0 asha k1 -     asha
visit 60 k1           ravi
visit 150 k1          asha
login 155 ravi m7 -   login again
visit 200 m7          ravi
visit 240 k1          login again
visit 260 k1
visit 280 m7
visit 390 m7
```

240 wali visit 150 wali ke 90 seconds baad aati hai, isliye paas hoti hai. 260 par idle time sirf 20 hai, par total limit session ko rok deti hai.

## Samasya samjho

- Ek session ke do times hote hain: start aur aakhri use.
- Purane id wale browser mein login us purane session ko khatam karta hai.
- Ek hi user ke kai sessions ho sakte hain, har device ka ek.

> **Note:** Browser ke tools mein Application, phir Cookies dekho: bahut si sites session id wahin ek cookie mein rakhti hain. Login par naya id zaroori hai: warna koi tumhe apna jaana hua id thama sakta hai, tumhare login ka wait kar sakta hai aur tumhara account use kar sakta hai.

## Hal tak pahuncho

### Example 1: chhoti si shaam

`idle` 20 aur `total` 50 lo. Login 100 par. 115 par visit paas, idle ka ant 135 par jaata hai. 134 par visit paas, ant 154 par jaata. Par total limit session ko 150 par khatam karti hai. 149 par visit paas hoti hai, aur 150 wali ko mana kiya jaata hai.

**Kyun ye example?** Sirf idle limit hoti to session chalta rehta; yahan doosri limit faisla karti hai.

### Brute force

Har event se pehle har session dekho aur khatam wale hatao. 30,000 events aur utne hi sessions tak par ye karodon checks hain.

### Optimal

Sessions ko id ke hisaab se map mein rakho. Id dikhe to uska session nikaalo aur dono times ko limits se compare karo. Koi limit poori ho to use delete karke `login again` do; warna aakhri use ko abhi ka time bana do. Login purana id delete karta hai aur naya jodta hai. Jo khatam sessions phir kabhi nahi dikhte wo memory mein pade rehte hain; asli server unhe beech beech mein saaf karta hai.

## Code likho

Ek `CardDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Check se pehle aakhri use likh dena. Tab mana ki gayi visit session ko jaga deti hai.

**Pehle check, phir renew, aur start ko kabhi renew mat karo.**
