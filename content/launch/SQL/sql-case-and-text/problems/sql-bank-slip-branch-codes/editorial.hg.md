## Samasya

**Har branch ki deposit slips ka total nikalo, chahe ek hi code kai tarah se type hua ho.**

## Samasya samjho

`'ND01'`, `'nd01'` aur `' ND01 '` ek hi branch hain. NULL, `''` aur `'   '` teeno ka matlab "code nahi" hai, jise `'UNKNOWN'` dikhana hai.

> **Note:** Spaces wali string NULL nahi hoti. Akela `COALESCE` use nahi pakad payega.

- Har clean code ki ek row.
- `code` se sort karo.

## Hal tak pahuncho

1. Wahi code chhote letters mein aur peeche space ke saath. **Kyun ye example?** Isse dikhta hai ki grouping safai ke baad honi chahiye.
2. Ek slip mein NULL aur doosri mein teen spaces. **Kyun ye example?** Dono ek hi `'UNKNOWN'` row mein aani chahiye.

Andar se bahar ki taraf saaf karo: `TRIM` dono siron ke spaces kaatta hai, `UPPER` capital banata hai, `NULLIF(x, '')` khaali result ko NULL banata hai, aur `COALESCE` us NULL ko `'UNKNOWN'` naam deta hai.

Phir poore expression par group karo. Ek galat raasta jo aasaan lagta hai, wo hai column ka naam `branch_code` rakhna ya `GROUP BY branch_code` likhna: isse type kiya hua text group hota hai, aur ek branch kai rows mein dikhti hai.

## Code likho

Pehla tab expression ko `GROUP BY` mein dobara likhta hai. Doosra CTE mein safai karta hai, to bahar wali query ek aam report jaisi padhi jaati hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `'  nd02'` se `ND02` banta hai, NULL wali slip `UNKNOWN` banti hai, aur dono `ND01` slips ka total 1200 hota hai.

**Time complexity:** ek scan, har row par sasta string kaam, phir sort karke grouping, `O(N log N)`. `branch_code` par normal index madad nahi karta, kyunki hum expression par group kar rahe hain.

**Pehle saaf karo, phir group karo.**
