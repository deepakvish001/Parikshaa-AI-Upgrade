## Samasya

**Har innings ke saath batter ka ab tak ka best score dikhao aur batao ki is innings ne use toda ya nahi.**

## Samasya samjho

`runs` NULL wali rows matlab player ne bat nahi kiya, isliye wo board se bahar hain. Order date se hai, phir `match_no` se. Apne best ki barabari karna naya best **nahi** hai.

> **Note:** 0 run wali pehli innings bhi `'yes'` hai: todne ke liye pehle kuch hai hi nahi.

## Hal tak pahuncho

**Kyun ye example?** Ek batter 34, 12, 34 aur phir 51 banati hai. `runs = best_so_far` dono baar true hai, par naya sirf pehla hai.

Isliye current row wala maximum is sawaal ka jawab nahi de sakta. Humein **usse pehle** ki rows ka maximum chahiye. `1 PRECEDING` par khatam hone wala frame yahi deta hai. Pehli innings me frame khaali hota hai aur result NULL, jise `COALESCE(best_before, -1)` aisa score bana deta hai jo koi bhi tod de.

> **Note:** `LAG` sirf ek pichhli innings dekhta hai. Record ko un sabse aage hona chahiye.

## Code likho

Pehla tab `WITH` step me dono maximum nikalta hai. Dusra har innings ko pehle wali innings se left join karta hai, taaki pehli innings ki row bachi rahe.

[[code-tabs]]

## Jaancho aur seekho

Scores 34, 12, 34, 51 se best values 34, 34, 34, 51 aur answer yes, no, no, yes bante hain.

**Time complexity:** windows ko har order par ek sort chahiye, `O(N log N)`. Join har innings ko saari purani innings se compare karta hai, jo ek player ki innings ke square ke saath badhta hai.

Common galtiyan: `>=` lagana, fixtures shift hone ke baad bhi match number se order karna, aur NULL ko comparison ke baad filter karna. Dimaag me "pehle tak" aur "ab tak" ko alag rakho.
