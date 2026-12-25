## Samasya

**Har balance amounts se dobara nikalo, phir har account ki pehli row batao jahan stored number match nahi karta.**

## Samasya samjho

Stored column hi shak ke ghere mein hai, isliye woh input nahi ban sakta. Sach hai opening balance plus is row tak ke saare amounts, time ke order mein.

> **Note:** `NULL <> 500` true nahi, unknown hota hai. Gayab balance ke liye `IS NOT` chahiye.

## Hal tak pahuncho

**Kyun ye example?** Bilal ki pehli row sahi hai aur doosri 100 se galat, to jawab ek khaas row hai, sirf account ka naam nahi.

Sabse lubhaavna check hai "pichhla stored balance plus amount is stored balance ke barabar ho". Sasta lagta hai, par ek row galat hote hi agli rows galat base par jaanchi jaati hain. Khiska hua balance phir theek dikhta hai, aur ek typo do bad rows jaisa lagta hai.

Correlated subquery jo saare pehle wale amounts jode, sahi hai par har row ke liye history dobara padhti hai. Window sum use ek hi baar padhta hai.

## Code likho

`checked` expected balance banata hai. `bad` sirf na-match rows rakhta hai, har account mein number aur ginti ke saath. Bahar wali query number 1 leti hai.

[[code-tabs]]

Order mein `posted_at` ke baad `entry_id` zaroori hai, warna same pal ki do entries ko ek hi running total milta hai.

## Jaancho aur seekho

NULL balance, ek pal ki do entries, bade id wali late-synced row, galat row ke baad sahi rows, aur saaf account try karo.

**Time complexity:** window ke liye `n` rows ka ek sort, `O(n log n)`; correlated version account ke `k` rows par `O(n·k)` hai.

**Column ka audit karo to use source se banao, khud usi se kabhi nahi.**
