## Samasya

**Wo artists dhoondo jinke paas saare counted plays ka kam se kam 10 percent hai.**

## Samasya samjho

30 seconds se kam ka play skip hai. Wo na artist me judta hai na total me. Artist ki pehchaan `artist_id` se hai, kyunki naam repeat ho sakte hain.

> **Note:** Share tabhi matlab rakhta hai jab fraction ka upar aur neeche wala hissa ek hi rule maane.

## Hal tak pahuncho

Maan lo counted plays 17, 2 aur 1 hain. **Kyun ye example?** Beech wale artist ke paas theek 10 percent hai aur use rehna hai, aakhri ke paas 5 hai aur use hatna hai.

Ab data me 50 skips jodo. Agar total seedha `plays` table se lo to wo 70 ho jaata hai, aur 2 plays wala artist list se gir jaata hai, jabki asli listening me kuch nahi badla.

Isliye total **usi step se** banate hain jo hamare paas pehle se hai:

1. `artist_plays`: har artist ke counted plays.
2. `overall`: ek row, step 1 ka sum.
3. Wo row har artist se join karo, filter karo, share nikalo.

Skip wala rule ek hi jagah likha hai aur dono numbers use maante hain.

## Code likho

Boundary ke liye poore numbers compare karo: `plays * 10 >= total`. Print hone wale share ke liye `100.0` use karo, warna SQLite integer division karke decimals kaat deta hai.

[[code-tabs]]

## Jaancho aur seekho

Teen barabar artists ho to har share 33.3 print hota hai, aur tie `artist_id` se tootta hai. Agar har play skip hai to step 1 khali hai aur koi row nahi aati. **Time complexity:** do joins aur ek grouping, `N` plays ke liye `O(N log N)`; grouped step ko dobara jodna artists ki ginti me linear hai.
