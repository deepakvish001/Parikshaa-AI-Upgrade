## Samasya

**Har city ke second-highest delivered total wale restaurants batao, aur jin cities mein aisa koi nahi unhe NULL ke saath dikhao.**

## Samasya samjho

Ek line mein chaar rules chhupe hain: sirf delivered paisa ginta hai, ranking city ke andar hoti hai, tie wale same position par hote hain, aur koi city gayab nahi honi chahiye.

> **Note:** "Second-highest" ka matlab lagbhag hamesha doosri alag value hota hai. Interview mein SQL likhne se pehle ye zor se confirm karo.

## Hal tak pahuncho

Ek city lo jiske totals 900, 900, 700 aur 500 hain. **Kyun ye example?** `RANK` 1, 1, 3, 4 deta hai, to position 2 hoti hi nahi. `DENSE_RANK` 1, 1, 2, 3 deta hai, to 700 mil jaata hai. `ROW_NUMBER` ek 900 wale ko galti se second bol dega.

Plan:

1. Har restaurant ke delivered orders ka total nikalo.
2. Har city ke andar totals par `DENSE_RANK` lagao.
3. Distinct cities se shuru karo aur rank 2 wali rows ko `LEFT JOIN` karo.

## Code likho

Position 2 wali condition `ON` clause mein hai. `WHERE` mein rakhoge to NULL wali rows phir se hat jayengi.

Doosre approach mein window nahi chahiye: har city ka maximum lo, phir usse strictly neeche ka sabse bada total. Second place ke liye theek hai, par fifth ke liye lamba ho jaata hai, jabki ranking mein sirf ek number badalta hai.

[[code-tabs]]

## Jaancho aur seekho

Ek restaurant wali city, sab totals barabar wali city, sirf cancelled orders wali city aur khali tables try karo. Pehli teeno ek NULL row deti hain; khali tables kuch nahi. **Time complexity:** ek join, ek grouping aur window ke liye sort, `N` orders par lagbhag `O(N log N)`.
