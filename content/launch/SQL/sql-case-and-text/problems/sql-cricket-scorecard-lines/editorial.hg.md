## Samasya

Kai columns ko jodkar ek display line banao, padding, initials, not-out star aur `DNB` case ke saath.

## Samasya samjho

Har batter ko line milti hai, use bhi jiski batting nahi aayi. Do values NULL ho sakti hain: middle name aur score. Duck (0 runs) asli score hai, use `0` chhapna hai, `DNB` nahi.

## Hal tak pahuncho

`||` operator text jodta hai, par **koi bhi NULL hissa poora result NULL bana deta hai**.

1. Bina middle name wala player. **Kyun ye example?** `substr(middle_name, 1, 1) || '.'` NULL hai, jo poori line mita dega. `COALESCE(..., '')` use khaali bana deta hai.
2. Shirt 42. **Kyun ye example?** Aage `'#00'` likhne se `#0042` banta hai. `printf('%03d', shirt_no)` exactly teen digits tak pad karta hai.
3. Score 0. **Kyun ye example?** Yeh `runs IS NULL` aur "koi run nahi" ko alag karta hai.

Dhyan do, `COALESCE` letter **aur** dot dono ko saath lapetta hai, isliye middle name na ho to akela dot nahi bachta.

> **Note:** NULL text ke liye `printf` par bharosa mat karo: woh khaali string chhapta hai, isliye `printf('%s.', NULL)` phir bhi dot chhod deta hai.

## Code likho

Line ko left se right banao. Ek `CASE` `DNB` aur score mein se chunta hai, aur andar ka chhota `CASE` star lagata hai. Doosra tareeka `substr('00' || shirt_no, -3)` se pad karta hai, jo aakhri teen characters rakhta hai, aur NULL score ko `COALESCE` se `DNB` par le aata hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein shirt 7 ki line `#007 M.S. Rao 45* (30)` banti hai.

**Time complexity:** ek scan, har row par constant string kaam (`O(N)`); `shirt_no` ka unique index order de deta hai, warna sort `O(N log N)` leta hai.

**Aam galtiyan:** NULL middle name se line gayab hona, fix zero prefix, aur duck ko `DNB` maanna.
