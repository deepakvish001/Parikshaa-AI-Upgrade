## Samasya

Wo din list karo jin par station me lagatar do baar temperature badhna poora hota hai. Sample 1 me 03 May qualify karta hai, kyunki temperature 38.0, 39.5, 41.0 gaya.

## Samasya samjho

Ek station ki teen rows chahiye: aaj, ek peeche aur do peeche. Dono kadam **upar** hone chahiye: aaj kal se zyada, aur kal parson se zyada.

> **Note:** "Dono purane dinon se zyada" alag rule hai. 38.0, 39.0 ke baad 40.0 par dono rule same hain, lekin 39.0, 38.0, 40.0 sirf galat rule me paas hota hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 me 04 May ko girawat hai, to uske baad rises ki ginti phir se shuru hoti hai.

`LAG(max_temp, 1)` ek row peeche ki value deta hai aur `LAG(max_temp, 2)` do row peeche ki. Dono `PARTITION BY station ORDER BY reading_date` use karte hain. Window ka result usi `WHERE` me check nahi ho sakta, isliye dono values CTE me nikalo aur bahar filter karo.

NULL ke liye extra code nahi chahiye. NULL se har comparison unknown hai, aur `WHERE` unknown rows hata deta hai. NULL rows pehle hata doge to door ke din aapas me chipak jayenge.

## Code likho

Tabs me do look-back wala tareeka hai, aur ek jo rows ko number deta hai aur har row ko usse pehle ki do se join karta hai.

[[code-tabs]]

Yahan inner join safe hai, kyunki jis row ke peeche do rows nahi, wo qualify ho hi nahi sakti.

## Jaancho aur seekho

Barabar temperature, fail sensor, sirf do rows wala station aur gayab date test karo.

**Time complexity:** window ke liye rows ek baar sort hoti hain, `O(N log N)`, phir ek pass me filter. Dono look-back same order share karte hain.

**Takeaway:** rule ke har kadam ko alag comparison me likho.
