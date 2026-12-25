## Samasya

**Eligible accounts ko, ameer pehle, chaar lagbhag barabar lists me kaato.**

## Samasya samjho

Pehle tay karo line me kaun hai: open accounts jinka balance pata hai. Phir ek pakka order banao, jisme barabar balance `account_no` se tootta hai, taaki do officers ko kabhi alag split na mile.

> **Note:** Das accounts se 3, 3, 2 aur 2 ki lists banti hain. Remainder shuru ki lists ko ek-ek karke milta hai.

## Hal tak pahuncho

**Kyun ye example?** Saat eligible accounts hain aur ek closed. Saat se 2, 2, 2, 1 banta hai, to closed account ko aakhri jagah nahi leni chahiye.

SQL me isi kaam ke liye `NTILE(4)` hai. Ye badi lists pehle wala rule maanta hai aur teen rows par lists 1, 2 aur 3 deta hai.

## Code likho

`WHERE` me filter karo, jo window functions se pehle chalta hai, phir poore ordering ke saath `NTILE(4)` lagao. Doosra tab `ROW_NUMBER()` aur total count se wahi hisaab haath se karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample ka dry run: closed account hat jaata hai, saat rows bachti hain, aur list sizes 2, 2, 2 aur 1 hote hain.

**Time complexity:** ek scan aur eligible rows ka ek sort, `O(N log N)`.

> **Note:** `NTILE` position se baantta hai, value se nahi. Do barabar balance alag lists me ja sakte hain, isliye tie-break zaroori hai.

**Common mistakes:** `NTILE` ke baad filter karna, jisse closed accounts jagah gher lete hain; `(position - 1) * 4 / total + 1` use karna, jo extra rows alag lists me daalta hai; sirf balance se order karna.

**Follow-up:** har branch ke andar split chahiye to `PARTITION BY` jodo, aur har branch alag kategi.
