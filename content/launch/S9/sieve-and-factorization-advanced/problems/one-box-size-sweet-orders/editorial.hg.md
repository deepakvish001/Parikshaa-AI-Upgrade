## Samasya

**Ek box size chuno jisse saare boxes ka kul daam sabse kam ho.**

```text
Input   Output
2 2     4 12
4 3
```

Orders 4 aur 3, printing 2: size 4 me har order ko ek box, daam 2 guna 6 yaani 12. Ye sabse sasta hai, to jawab 4 12 hai.

## Samasya samjho

- `c` ek box ka fix hissa hai, aur `k` bhi uske daam me judta hai.
- Har order alag se upar round hota hai.
- Sabse bade order se upar ke size bas har box mehenga karte hain.

> **Note:** Chhote size me bahut saare saste boxes lagte hain, bade me thode mehenge. Kharcha ek hi disha me nahi chalta, isliye binary search nahi chalta.

## Hal tak pahuncho

### Example 1: do orders aur muft printing

Orders 6 aur 2, `c = 0` lo. Size 1 ka kharcha 8. Size 2 me 3 + 1 = 4 boxes of 2, wo bhi 8. Size 3 me 2 + 1 = 3 boxes of 3, yaani 9. Jawab size 1 hai.

**Kyun ye example?** Do sizes barabar aate hain, to chhota rakhna padta hai.

### Brute force

`M` yaani sabse bade order tak har size ke liye saare `n` orders ke boxes jodo. Ye `5·10^10` divisions hain.

### Optimal

`a` ko ek box chahiye, aur `k`, `2k`, `3k` aage me se har wo jo `a` se chhota hai, uske liye ek aur. To size `k` ke kul boxes hain 0 se bade orders, plus `k` se bade, plus `2k` se bade, aur aise hi. Har size ke orders gino, phir suffix sum se har `x` se bade orders nikaalo. Size `k` ke liye sirf `k` ke multiples dekho. Saare sizes milkar karib `M ln M` steps lete hain. Boxes aur kharche ke liye 64-bit lo.

## Code likho

Input padho, `bestBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-box-size-sweet-orders-run]]

Time complexity O(n + M log M) hai aur extra space O(M) hai.

Aam galti: sirf order sizes aazmana, ya ye maan kar search karna ki kharche ki ek hi ghaati hai.

**Ek divisor par floor ya ceil ka jod uske multiples ke blocks me chal kar nikalta hai.**
