## Samasya

**Har screen ke beche gaye seats ka median batao, un screens ka bhi jinke paas ginne ko kuch nahi.**

## Samasya samjho

Yahan SQLite me `MEDIAN` nahi hai, to beech wali value khud dhoondhni hai. Sorting value se hogi, date se nahi, aur NULL ka matlab zero nahi hota.

> **Note:** Median sorted list me position ki baat hai. Number dene se pehle tay karo ki list me kya-kya hai.

## Hal tak pahuncho

**Kyun ye example?** Audi 1 me 40, 55, 90 hain: beech ki ek value, 55. Audi 2 me 20, 60, 60, 80 hain: beech ki do values, dono 60. Ek sample me count odd hai, doosre me even.

Har screen ki values ko `ROW_NUMBER()` se number do aur `COUNT(*) OVER` se gino. Integer division me beech ki positions `(n + 1) / 2` aur `(n + 2) / 2` hoti hain. `n = 5` par dono 3 dete hain; `n = 4` par 2 aur 3. In rows ka average lene se dono case bina `CASE` ke nikal jaate hain.

## Code likho

Number dene se pehle NULLs hata do, warna wo sort me sabse aage baithkar beech ko khiska dete hain. `screens` se `LEFT JOIN` karo aur position wali condition `ON` me rakho. Doosra tab running counts se neeche aur upar wali beech ki values nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Jaancho: ek show, do shows, saari values barabar, sirf NULL rows, aur ulte-seedhe order me entry hue shows.

**Time complexity:** har screen ke shows ka sort sabse mehnga hai: `S` shows ke liye `O(S log S)`.

> **Note:** `AVG` decimal deta hai, to 21 aur 34 jaise do beech wale numbers se 27.5 milta hai. Integers par `SUM / COUNT` likhoge to 27 aayega.

**Common mistakes:** sirf ek beech wali row lena, aur show ke order se number dena.
