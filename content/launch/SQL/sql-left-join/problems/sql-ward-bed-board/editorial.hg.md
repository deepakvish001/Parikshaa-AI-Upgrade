## Samasya

**Har ward ke beds, occupied beds aur free beds dikhao.**

## Samasya samjho

Data ek chain hai: ward ke beds hain, bed ke stays. Ho sakta hai ward mein koi bed na ho, aur bed par abhi koi patient na ho. Dono ko phir bhi sahi ginna hai.

> **Note:** `LEFT JOIN` ke baad optional table par tika agla join bhi `LEFT JOIN` hona chahiye, warna NULL rows chali jaati hain.

## Hal tak pahuncho

1. Ek bed jo kabhi use nahi hua. **Kyun ye example?** Wo bed hai, to `total_beds` mein ginta hai aur khaali hai.
2. Ek bed jiske 2 purane aur 1 open stay hain. **Kyun ye example?** Saare stays join karne par 1 bed ki 3 rows banti hain.
3. Ek bed jiske sirf purane stays hain. **Kyun ye example?** Wo khaali hai, par `WHERE` wala test use mita dega.
4. Ek ward jisme koi bed nahi. **Kyun ye example?** Use 0 dikhana chahiye, 1 nahi.

`ON` mein sirf open stays join karo. Tab bed zyada se zyada 1 row se match hota hai, to `COUNT(b.bed_id)` beds ki ginti hai aur `COUNT(s.stay_id)` occupied ki.

## Code likho

Doosri query pehle busy beds mark karti hai, phir ward ke hisaab se total karke saare wards se jodti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Cardiac ward 3 rows deta hai, har bed ki ek. Sirf bed 1 ke paas stay id hai, to 3, 1, 2 aata hai. Children 2 rows aur 2 stay ids deta hai, to 0 beds free hain.

Samay beds aur stays ka index lookups ke saath ek pass, phir grouping aur sort hai, lagbhag `O((W + B + S) log(B + S))`.

**Aam galtiyan:** open stay wala test `WHERE` mein; `COUNT(*)`; poori history join karke beds ko kai baar ginna.
