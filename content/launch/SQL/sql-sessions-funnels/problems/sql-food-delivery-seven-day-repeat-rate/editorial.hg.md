## Samasya

**Pehle orders ke har us mahine ke liye jiske saare 7 din wale windows band ho chuke hon, nikalo ki kitne hisse ne 7 din ke andar dobara order kiya.**

## Samasya samjho

Do ghadiyan hain. Repeat window customer ki hai; completeness mahine ki.

> **Note:** Adhura mahina hamesha asliyat se kharab dikhta hai, kyunki kuch customers ke din abhi baaki hote hain.

## Hal tak pahuncho

Maano report date 5 February hai aur January ka eklauta pehla order 3 January ko tha. **Kyun ye example?** Us customer ka window kab ka band ho gaya, phir bhi January complete nahi: 31 January ko aane wale ke paas 7 February tak ka time hai. Isliye mahine ka aakhri din + 7 test karo, mila hua sabse naya pehla order nahi. SQLite me woh date `date(month || '-01', '+1 month', '-1 day', '+7 days')` hai.

## Code likho

Customer wale delivered orders rakho, har customer ki pehli date lo, aur uske 7 din ke andar wale orders wapas join karo. Pehla order khud bhi us join me hai, isliye do ya zyada rows ka matlab repeat hai. Isse har customer ki ek row banti hai; phir mahine se group karo aur sirf band ho chuke mahine rakho.

[[code-tabs]]

## Jaancho aur seekho

Din 7 aur din 8, cancelled pehla order, same second ke do orders, guests, leap year ka February aur theek boundary wali report date test karo. **Time complexity:** grouping aur ek indexed join, `N` orders ke liye `O(N log N)`.
