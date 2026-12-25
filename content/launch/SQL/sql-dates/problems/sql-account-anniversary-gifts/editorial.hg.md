## Samasya

**Woh accounts list karo jinki agli anniversary aaj se 30 din ke andar aati hai.**

29 February ko khula account us saal 28 February ko anniversary manata hai jisme leap day nahi hota.

## Samasya samjho

> **Note:** `date('2024-02-29', '+3 years')` `2027-03-01` deta hai, 28 February nahi. SQLite na maujood date ko aage khiska deta hai.

- Aaj ka matlab 0 din baaki, aur 30vaan din shamil hai.
- December mein anniversary agle saal mein ho sakti hai.
- Account khulne ka din khud anniversary nahi hai.
- NULL opening date chhod di jati hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein aaj ki anniversary hai aur leap year mein 29 February wala account hai.

30 din ki window sirf is saal ya agle saal tak pahunch sakti hai. Isliye dono candidate years banao, aur har ek mein saal ko `opened_on` ke month aur day ke saath jod kar date banao.

Sirf `02-29` par dhyan chahiye. Saal test karo: `strftime('%m', y || '-02-29')` leap year mein `'02'` aur warna `'03'` hota hai. Doosre case mein `02-28` lo.

Phir woh candidates rakho jo kam se kam ek saal purane hain aur 0 se 30 din aage hain.

> **Note:** Sirf month aur day ka text compare karna 31 December ke paar toot jata hai.

## Code likho

Pehla tab do candidates banata hai. Doosra aaj se 31 dates likhta hai aur accounts se match karta hai, aur ordinary year ke 28 February ko 29 February bhi maanta hai.

[[code-tabs]]

## Jaancho aur seekho

Ise December ke aakhir mein, dono tarah ke saal ke February ke aakhir mein, aur account khulne ke din chalao.

**Time complexity:** pehla tareeka har account ke do candidates banata hai, to `N` accounts ke liye sort samet `O(N log N)` hai. Doosra `N` accounts ko 31 dates se jodta hai, `O(31 N)`, phir sort karta hai.

**Leap day ka rule khud tay karo; date function par mat chhodo.**
