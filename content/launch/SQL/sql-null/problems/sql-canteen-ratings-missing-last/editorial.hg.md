## Samasya

**Jin dishes ko 4 nahi mila unki list banao, sabse kamzor pehle, aur bina rating wali aakhir me.**

Sample me Samosa (2.8) sabse aage hai, phir Idli aur Poha (dono 3.6), aur bina rating wali Lassi aakhir me. Vada Pav (4.5) bahar hai.

## Samasya samjho

Do alag kaam hain: rows chunna aur unhe order karna. NULL dono me dikkat karta hai.

> **Note:** NULL ke saath comparison na sach hota hai na jhooth. Wo unknown hota hai, aur `WHERE` sirf sach wali rows rakhta hai.

Bina rating wali dish ne 4 nahi kamaya, isliye wo list me honi chahiye. Akela `rating < 4` use phenk deta hai.

## Hal tak pahuncho

Ratings 2.8, 4.0 aur NULL lo.

**Kyun ye example?** Isme ek value pass hoti hai, ek boundary par hai aur ek gayab hai. Sirf 2.8 aur NULL bachne chahiye.

To filter hai `rating < 4 OR rating IS NULL`. Order ke liye, SQLite NULL ko har number se chhota maanta hai, isliye seedha ascending sort bina rating wali dishes ko pehle dikha dega. Expression `rating IS NULL` rated dishes ke liye 0 aur baaki ke liye 1 hota hai. Pehle is par sort karne se bina rating wali aakhir me chali jaati hain.

Tie `price DESC` aur phir `dish_id` se tootta hai.

## Code likho

Pehla tab flag par sort karta hai. Doosra sirf filter me NULL ko 0 banata hai aur `NULLS LAST` maangta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisi table try karo jisme kuch bhi rated nahi: har dish price ke order me aati hai. Jisme har dish 4 ya zyada ho, wahan result khali hai.

**Time complexity:** `n` rows ka ek scan, phir sort, `O(n log n)`.

**Aam galtiyan:** `IS NULL` bhool jaana; NULL ko sort me aage rehne dena; `ORDER BY` me NULL ko 0 banana.

**Filter aur sort NULL ke saath alag bartaav karte hain, isliye dono soch kar tay karo.**
