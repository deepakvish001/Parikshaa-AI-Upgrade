## Samasya

**Aise users dhoondo jinka successful spend signup se latest payment tak har calendar month mein badha.**

## Samasya samjho

Asli trap gayab month hai. `GROUP BY` sirf un months ki rows banata hai jinme payment hai, to May se "pehle" wali row March ho sakti hai.

> **Note:** `LAG` ka matlab pichhli row hai, pichhla month nahi. Gaps alag se check karo.

## Hal tak pahuncho

January 100, February 200, March mein kuch nahi, April 300 lo. **Kyun ye example?** Har `LAG` comparison upar jaata hai, phir bhi run tooti hui hai.

Har month ko number banao, `year * 12 + month`, taaki December aur January padosi rahein. Run mein gap tabhi nahi hota jab paying months ki ginti latest month number minus signup month number plus 1 ke barabar ho. Yahi ek test khali signup month bhi pakad leta hai.

Baaki bas `LAG` comparison hai, jisme koi month pichhle se chhota ya barabar nahi milna chahiye.

## Code likho

Successful payments ko month wise jodo, pichhla total lagao, phir saare rules `HAVING` mein rakho. Har total pichhle se bada hai, isliye `MAX(total)` hi latest total hai.

Gaps ko aankhon se dekhna ho to har user ke liye signup month se latest payment month tak recursive calendar banao aur totals ko `LEFT JOIN` karo. Gayab month khali row ban kar rule fail karta hai. Ye lamba hai, par debug karna aasaan.

[[code-tabs]]

## Jaancho aur seekho

Barabar wala month, sirf failed payments wala month, der se pehla payment, naye saal ke paar wali run aur sirf ek month check karo. **Time complexity:** payments ki grouping aur sorting, `N` rows par lagbhag `O(N log N)`.
