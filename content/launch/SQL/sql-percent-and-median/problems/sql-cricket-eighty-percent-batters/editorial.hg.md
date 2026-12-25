## Samasya

**Har team ke liye top scorers ka sabse chhota group dikhao jo 80% runs tak pahunche, saath me aakhri wale ke barabar har player.**

## Samasya samjho

Hume sorted list par running total chahiye, phir ek cut. Jo player line paar karta hai, wo cut ke andar aata hai.

> **Note:** "80% tak pahunchne tak" ka matlab: player tab liya jaata hai jab usse **pehle** ke runs abhi 80% se kam the.

## Hal tak pahuncho

**Kyun ye example?** Falcons: 50, 30, 15, 5. Asha ke baad 50 hain, jo kam hai, to Irfan liya jaata hai. Ab 80 ho gaye aur hum rukte hain.

Ties list badal dete hain. 40, 20, 20, 20 me target 80 teesre player par poora ho jaata hai, par chauthe ka total bhi wahi hai, to chaaron andar aate hain. Ye faisla naam ke order se nahi ho sakta.

`ORDER BY runs DESC` wali window me frame na likho to `RANGE` lagta hai, isliye barabar wale players ka running total ek hi hota hai: hume yahi chahiye. Unke mile-jule runs ghatao to us level se upar ke runs milte hain.

## Code likho

Pehle innings jodo. Level tab rakho jab `5 * (running - level_runs) < 4 * team_runs` ho, jo poore numbers me 80% ka test hai. 0 runs wali team ise khud fail kar deti hai. Doosra tab subqueries se "itne ya upar" aur "upar" nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Jaancho: line par ties, 80% se zara kam total, ek hi batter, aur do teams me same naam.

**Time complexity:** grouping aur ek sort, `O(N log N)`; subquery wala tarika players me quadratic hai.

**Common mistakes:** `<= 80%` likhne se line paar karne wala player chhoot jaata hai; `ROWS` frame ties ko tod deta hai.
