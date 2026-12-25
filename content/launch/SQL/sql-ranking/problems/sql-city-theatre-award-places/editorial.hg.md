## Samasya

**Har theatre ko do tables se summarise karo, phir har city ke theatres ko teen niyamon se place do.**

## Samasya samjho

Kamaai `shows` se aati hai, ratings `reviews` se. Theatre kisi ek mein gayab ho sakta hai, phir bhi use dikhna chahiye.

> **Note:** 3 shows aur 4 reviews wala theatre, dono lists seedhe join hone par 12 rows ban jata hai. Tab har ticket 4 baar gina jata hai.

**Kyun ye example?** Pune ke do theatres barabar kamaate hain, isliye faisla doosra niyam karta hai.

## Hal tak pahuncho

Safe order yeh hai: pehle har list ko per theatre ek row tak chhota karo, phir join karo. `money` takings aur show count deta hai. `rating` average deta hai.

Dono ko `theatres` se `LEFT JOIN` karo. Money row na ho to matlab 0. Rating na ho to NULL hi rehne do, kyunki output mein rating na hona aur zero stars ek baat nahi hai.

Places ke liye `ORDER BY takings DESC, avg_stars DESC, shows_run` teeno niyam baari baari se kehta hai. Descending order mein NULL aakhir mein aata hai, wahi chahiye. `RANK` shared place ke baad gap chhodta hai.

Doosra tab subqueries se behtar theatres ginta hai.

## Code likho

Teen blocks, phir `city` se partition ki hui ek ranking. Window ka order aur output ka order alag cheezein hain, isliye dono likho.

[[code-tabs]]

## Jaancho aur seekho

Bahut reviews wala theatre, bina review wala, kabhi show na chalane wala, aur exact teen tarfa tie test karo.

**Time complexity:** `S` shows, `R` reviews aur `T` theatres par grouping aur sorting `O(S log S + R log R + T log T)` hai.

**Seekh:** join se pehle aggregate karo, aur har tie niyam ko sort key likho.
