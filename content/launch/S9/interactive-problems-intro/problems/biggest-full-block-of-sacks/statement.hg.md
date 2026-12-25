Ek godown me boriyan baayin deewar se lagakar rakhi hain. Dher me `R` rows aur `C` columns hain; row `1` sabse neeche hai. **Har row column 1 se bina gap ke bhari hai, aur kisi row me neeche wali row se zyada boriyan nahi hoti.** Row khaali bhi ho sakti hai.

`ask(r, c)` `1` lautata hai agar row `r`, column `c` me bori hai, aur `0` agar nahi.

Ek **block** neeche ki `k` rows aur baayin taraf ke `w` columns se banta hai, jisme har jagah bori ho. Uska size `k * w` hai. **Block ka sabse bada size batao, aur wo sabse chhota `k` jo ye size deta hai.** `ask` ko zyada se zyada `R + C` baar call kar sakte ho; ek aur call par `Too many questions` print hota hai aur program ruk jaata hai.

Function `biggestBlock(R, C)` likho (Python aur C me: `biggest_block`) jo size aur `k` lautaye.
