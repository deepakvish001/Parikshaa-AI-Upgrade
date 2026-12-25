## Samasya

**Cohort retention triangle banao, zero cells ke saath par future ke bina.**

## Samasya samjho

Zero cell ke peeche koi payment nahi hota, isliye payments ko group karke woh kabhi nahi banta. Future month ke peeche bhi koi payment nahi, par usse bahar rakhna hai. Triangle ki shape jaan boojh kar generate karni padti hai.

> **Note:** Failed attempt na user ko cohort mein daalta hai, na calendar ko aage badhata hai.

## Hal tak pahuncho

Maan lo January cohort January aur April mein pay karta hai, aur table ka sabse naya payment May mein hai. **Kyun ye example?** Yeh teen tarah ke khaali cells alag karta hai: February aur March triangle ke andar ke asli zero hain, May kinare ka zero hai, aur June future hai. Toh January ko theek 5 rows chahiye.

Steps:

1. Har user aur active month ki ek row, month ko `year * 12 + month` likho.
2. Unme sabse chhota cohort hai.
3. Har cohort ke liye 0 se global aakhri month tak offsets generate karo.
4. Counts ko LEFT JOIN karo aur 0 bharo.

## Code likho

Poore number wala month saalon ke paar difference ko seedha subtraction bana deta hai. Step 1 ka `DISTINCT` ek month ke do payments ko ek baar ginta hai.

[[code-tabs]]

Doosra approach har user ko uske pehle month se saare months ke saath jodta hai aur ginta hai ki kisne sach mein pay kiya.

## Jaancho aur seekho

Aisa month jisme koi payment nahi, aisa cohort jo kabhi wapas nahi aata, December se January ka step aur failed pehla attempt check karo. **Time complexity:** `N` payments group karne mein `O(N log N)`, plus triangle, jo zyada se zyada cohorts gunaa months hai.
