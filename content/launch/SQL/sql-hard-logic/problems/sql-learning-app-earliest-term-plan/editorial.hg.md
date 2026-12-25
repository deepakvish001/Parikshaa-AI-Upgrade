## Samasya

**Har course ko woh pehla term do jisme uske saare prerequisites ho chuke hon, ya NULL agar woh din kabhi nahi aata.**

## Samasya samjho

Course apne **sabse late** prerequisite ke ek term baad aata hai. Yaani uska term us par khatam hone wali sabse lambi chain ke courses ki ginti hai. Yeh topological order ke levels hain.

- Bina asli prerequisite wale course term 1 mein hain.
- Ghere ka, aur uske peechhe ki har cheez ka, koi term nahi.

> **Note:** Poore plan ke kam se kam terms sabse lambi chain hain, kyunki ek chain ke courses kabhi ek term share nahi kar sakte.

## Hal tak pahuncho

**Kyun ye example?** Doosre sample mein Machine Learning tak ek chain 2 lambi hai aur ek 3. Chhoti wali term 2 kehti hai, jo galat hai. Capstone ghere par nahi hai, phir bhi atka hai.

SQLite mein aisa loop nahi jo khatam courses ko hatata jaye, par recursive CTE chain ki lambaiyan bata sakta hai: har course lambai 1 par, phir har dependent ek zyada. `UNION` har `(course_id, term)` ko ek hi baar rakhta hai, to barabar raaste saste rehte hain.

Ghere par lambai badhti hi rehti hai. Bina repeat wali chain mein table se zyada courses nahi aa sakte, isliye walk ko `total + 1` tak jane dekar rok dete hain. Wahan tak sirf ghere par ya uske peechhe wale course pahunchte hain.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Alag lambai ki chains, self-loop, ghere ke peechhe wala course jiska ek normal prerequisite bhi ho, repeat aur khali rows jaancho.

**Time complexity:** `n` courses par walk mein zyada se zyada `n * (n + 1)` pairs hote hain, aur har pair index se apne dependents tak jata hai, to `e` rows ke liye lagbhag `O(n * e)`. Grouping aur sort `O(n log n)` jodte hain. Saaf graph mein pairs bahut kam bante hain.

Aam galtiyan: `MIN` lagana, sabse lambi chain ke bajaye saare prerequisites ginna, aur sirf ghere par tike courses ko bhool jana.
