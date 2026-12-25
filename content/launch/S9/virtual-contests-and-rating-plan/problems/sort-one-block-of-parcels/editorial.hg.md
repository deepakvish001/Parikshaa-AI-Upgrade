## Samasya

**Zyada se zyada ek block sort karke milne wali alag rows gino.**

```text
Input     Output
4         6
4 2 3 1
```

4 2 3 1 me pehli aur aakhri badli jagah ke pairs (1,2), (1,3), (1,4), (2,4) aur (3,4) hain. Bina badli row ke saath 6.

## Samasya samjho

- Jo block pehle se order me hai wo kuch nahi badalta.
- Alag blocks same row de sakte hain, isliye blocks ginna galat hai.
- Barabar weights me fark nahi dikhta.

> **Note:** Pehli aur aakhri badli jagah se badli hui row poori tarah tay ho jaati hai.

## Hal tak pahuncho

### Example 1: beech me ek halka parcel

2 3 1 4 lo. Jagah 1 pehli badli jagah ho sakti hai, kyunki baad me 1 aata hai jo 2 se chhota hai. Aakhri jagah 3 ho to row 1 2 3 4. Jagah 2 ko pehli maano to aakhri 3 ke saath 2 1 3 4. Jagah 4 par kuch khatam nahi hota, kyunki 4 sabse bada hai. Bina badli row ke saath 3 rows.

**Kyun ye example?** Isse dikhta hai ki jagah 4 tak jaane wala block kuch naya nahi deta.

### Brute force

Har block sort karke rows set me rakho. Lagbhag 5 * 10^9 blocks hain, aur har row lambi hai.

### Optimal

`l` aur `r` pehli aur aakhri badli jagahein hon. Sirf `l..r` sort karne se wahi row milti hai, to har pair theek ek row deta hai. Jagah `l` tabhi badalti hai jab uske baad `r` tak koi chhota weight ho. Yaani `r`, `l` ke next smaller weight par ya uske baad hai. Waise hi `l`, `r` ke previous larger weight par ya usse pehle hai. Dono stacks se nikaalo. `r` ko left se right chalao, har `l` ko uska next smaller weight aate hi Fenwick tree me daalo, aur previous larger jagah tak wale gino. 1 jodo.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sort-one-block-of-parcels-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf `a[l]` aur `a[r]` ko compare karna; beech ki value bhi kisi end ko hila sakti hai.

**Operations nahi, results gino: har result ko ek hi naam do.**
