## Samasya

**"Har code padosiyon ka XOR banta hai" wale `t` steps ke baad ki katar dhundho.**

```text
Input     Output
4 11      0 1 0 1
1 0 0 0
```

Akela 1 chalta hai, bant-ta hai aur wapas aata hai. 6 second baad katar shuru jaisi hai, to 11 second me second 5 wali katar milti hai.

## Samasya samjho

- Saare towers ek hi pal badalte hain.
- Khaali padosi 0 gina jaata hai.
- Niyam linear hai: katarein steps se pehle ya baad me XOR ki ja sakti hain.

> **Note:** `t` 10^18 tak hai, to second dar second wala koi hal nahi chalega.

## Hal tak pahuncho

### Example 1: pehle ring, phir sire

Ring par ek step ko "left XOR right" kaho. Do steps se `left2 XOR right2` milta hai, kyunki beech wali term do baar aakar kat jaati hai. Katar 9, 4 ke liye ring 0, 9, 4, 0, 4, 9 banate hain. Dono zero hamesha zero rehte hain, kyunki unke dono padosi hamesha barabar hote hain.

**Kyun ye example?** Isse dikhta hai ki dono copies ke beech zero kyun chahiye.

### Brute force

Ek ek second simulate karo. Ye `n · t` steps hain, bahut slow.

### Optimal

Ring par ek step -1 aur +1 shift ka XOR hai. XOR me ise square karne par beech wali term hat jaati hai, to `2^j` steps `-2^j` aur `+2^j` shift ka XOR hain. Siron ke liye `2n + 2` lambai ka ring `0, row, 0, reversed row` banao. Wo hamesha mirrored rehta hai, to zero zero hi rehte hain aur row wala hissa asli katar jaisa chalta hai. `t` ke har set bit ke liye ek jump lagao.

## Code likho

Input padho, `afterSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stadium-lamp-towers-after-many-run]]

Time complexity O(n log t) hai aur extra space O(n) hai.

Aam galti: seedhi katar par jump karna aur bahar ko 0 maanna; roshni siron se takra kar lautti hai.

**Linear XOR niyam do ki powers me kood sakte hain, aur mirror sire hata deta hai.**
