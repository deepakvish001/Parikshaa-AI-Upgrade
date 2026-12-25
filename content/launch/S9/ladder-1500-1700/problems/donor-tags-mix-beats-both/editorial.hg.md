## Samasya

**Un tag pairs ko gino jinka XOR dono tags se strictly bada hai.**

```text
Input     Output
4         4
2 1 9 6
```

Binary me tags 10, 1, 1001 aur 110 hain. Pair warning deta hai jab lambe tag me chhote tag ki sabse left wali jagah par 0 ho.

## Samasya samjho

- Pair unordered hai, isliye har do donors ek hi baar gine jaate hain.
- Barabar tags ka XOR `0` hota hai, to wo kabhi warning nahi dete.
- Tag `0` kabhi warning nahi deta, kyunki XOR bas doosra tag hota hai.

> **Note:** Sirf chhote tag ka sabse left `1` matter karta hai. Uske neeche ke bits ye nahi badal sakte ki do numbers me bada kaun hai.

## Hal tak pahuncho

### Example 1: ek lamba tag aur teen chhote tags

Tags 12, 1, 2 aur 4 lo. Binary me ye 1100, 1, 10 aur 100 hain. Tag 12 me right se jagah 1 aur 2 par 0 hai, to wo 1 aur 2 ke saath chalta hai. Jagah 3 par 1 hai, to 4 ke saath nahi. Tag 4 me jagah 1 aur 2 par 0 hai, to wo 1 aur 2 ke saath chalta hai. Tag 2 me jagah 1 par 0 hai, to wo 1 ke saath chalta hai. Ginti 5 hai.

**Kyun ye example?** Isme ek lamba tag hai jo kuch chhote tags ke saath chalta hai aur ek ke saath nahi.

### Brute force

Har pair check karo. 80000 donors me karib 3 billion pairs hain, jo bahut slow hai.

### Optimal

Chhote tag ko `s` aur bade ko `b` kaho. Agar dono ka sabse left `1` ek hi jagah hai, to XOR me wo jagah gayab ho jaati hai, aur XOR `b` se chhota hota hai. Agar `b` lamba hai, to `s` ke sabse left `1` ki jagah dekho. Uske upar XOR `b` jaisa hai. Us jagah par XOR `b` ka bit palat deta hai. To XOR tabhi bada hai jab `b` me wahan `0` ho. Gino ki har length par kitne tags hain. Phir har tag neeche ki har `0` wali jagah ki ginti jodta hai. Har pair ek hi baar, lambe tag se, gina jaata hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:donor-tags-mix-beats-both-run]]

Time complexity O(30 · n) hai aur extra space O(30) hai.

Aam galti: alag length wale saare pairs gin lena, lambe tag ka bit dekhe bina.

**Do binary numbers compare karne ke liye sirf wo sabse upar wali jagah dekho jahan wo alag hain.**
