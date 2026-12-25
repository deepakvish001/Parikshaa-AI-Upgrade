## Samasya

**Har wo bill list karo jo due date ke 7 din baad pay hua, ya abhi tak ruka hai, aur batao kitne din zyada.** Unpaid bills 15 April 2026 tak naape jaate hain.

## Samasya samjho

Do bills ek hi din due ho kar bhi alag tareeke se khatam ho sakte hain, to har row ko apni do dates chahiye:

- last safe day, yaani `due_on` plus 7 din;
- wo din jahan tak ginna hai, yaani `paid_on`, ya payment na ho to report date.

> **Note:** NULL ke saath comparison kabhi true nahi hota. `paid_on > last_day` chupchap wahi bills hata deta hai jo recovery team ko sabse zyada chahiye.

**Kyun ye example?** Theek last safe day par hui payment aur ek din baad wali payment rule ke do taraf baithti hain.

## Hal tak pahuncho

ISO dates text ki tarah sahi compare hoti hain, to `>` unpar chalta hai. Ghatana nahi chalta: `'2026-04-10' - '2026-04-01'` har ek ka sirf shuru ka saal padhta hai aur 0 deta hai. Mahine ke din wale numbers ghatana bhi theek nahi, kyunki 2 April minus 30 March negative ho jaata hai.

SQLite me iske do tools hain. `date(due_on, '+7 days')` month end khud paar kar leta hai. `julianday(d)` date ko din ka number banata hai, to do aise numbers ka antar dinon ki ginti hai.

Gayab payment ko `COALESCE` se bharo, wo rows rakho jahan end date safe day ke baad hai, aur ghatao.

Ulta bhi kar sakte ho: pehle `due_on` se din gino, 7 se bade gap rakho, aur 7 ghata do.

## Code likho

Chhota `WITH` block dono dates ko ek baar naam deta hai, jisse filter aur ghatana padhne me aasaan rehta hai.

[[code-tabs]]

## Jaancho aur seekho

2026 aur 2024 me February paar karne wala grace week, abhi tak late na hua unpaid bill, aur barabar deri wale do bills test karo.

**Time complexity:** `N` bills ka ek scan, phir late bills ka sort, `O(N log N)`.

**Takeaway:** dates ko modifiers se khiskao, `julianday` se naapo, aur compare karne se pehle tay karo ki gayab date ka matlab kya hai.
