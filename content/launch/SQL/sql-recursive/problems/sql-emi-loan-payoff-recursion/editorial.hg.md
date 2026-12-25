## Samasya

**Har loan ko mahina-dar-mahina chalao jab tak balance zero na ho, phir uski lambai, byaaj, aakhri kisht aur band hone ki date batao.**

## Samasya samjho

Har mahina pichhle mahine par tika hai, aur kitne mahine lagenge yeh pehle se pata nahi. Yeh recursion ka kaam hai, har loan ki har mahine ek row.

> **Note:** Paisa integer paise mein rakho. Aadha-upar rounding `(balance * rate + 5000) / 10000` hai, bina kisi floating point ke.

## Hal tak pahuncho

**Kyun ye example?** Pehle sample mein ek chhoti aakhri kisht hai aur ek bina byaaj wala loan, to dikhta hai ki aakhri payment aksar poori EMI nahi hoti.

Anchor mahina 0 hai, principal ke saath. Har step byaaj nikalta hai, `MIN(emi, balance + interest)` chukata hai aur naya balance rakhta hai. Balance 0 par rukta hai.

Khatra woh loan hai jiski EMI sirf byaaj bhar paati hai: balance kabhi ghatta nahi aur query khatam nahi hoti. Aise loans ko anchor se bahar rakho, phir `LEFT JOIN` se wapas lao taaki woh NULLs ke saath dikhein.

Dates doosra jaal hain. SQLite 31 January mein ek mahina jodkar March ke shuru mein pahunch jaata hai. Target mahine ke **start** par jao, phir "start plus day minus one" aur "us mahine ka aakhri din" mein se chhota lo. Pehle se chhoti ki hui date par mahine kabhi mat jodo.

## Code likho

`summary` schedule ko samet-ta hai: months sabse bada month number hai, byaaj ka jod lagta hai, aur aakhri payment balance 0 wali row par hai.

[[code-tabs]]

Doosra tab running totals recursion ke andar hi rakhta hai aur aakhri row padhta hai.

## Jaancho aur seekho

EMI pehle byaaj ke barabar, principal 0, mahine ke aakhir se shuruaat, leap year aur aadha paisa check karo.

**Time complexity:** recursion har loan ke har mahine ki ek row banata hai, `R` rows, yaani `O(R)` aur grouping ke liye `O(R log R)`.

**Recursive query ko ek saboot chahiye ki woh khatam hogi; yahan saboot yeh hai ki balance har mahine ghatta hai.**
