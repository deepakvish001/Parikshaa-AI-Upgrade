## Samasya

**Har country ki bookings jodo, har booking ko har country mein ek hi baar gino.**

## Samasya samjho

Bookings aur cities `package_stops` ke through many-to-many jude hain. Link har stop par hai, par sawaal har country ka hai.

> **Note:** Join rows ko repeat kare to jodne se pehle repeats hatao, `SUM` ke andar nahi.

## Hal tak pahuncho

1. Kathmandu aur Thimphu wala tour. **Kyun ye example?** Ye dono countries mein poora count hota hai, jo chahiye.
2. Kathmandu aur Pokhara wala tour. **Kyun ye example?** Join ek booking ki 2 Nepal rows deta hai, jo nahi chahiye.
3. 15000 wali 2 bookings. **Kyun ye example?** `SUM(DISTINCT amount)` unme se sirf ek jodega.

**Link ko usi level par unique banao jis level par report karni hai:** har (`package_id`, `country`) ki ek row. Ye list ban jaaye to har booking apni har country se theek ek baar milti hai. Status filter bookings ka hai, aur inner join wo countries chhod deta hai jinhe kisi ne book nahi kiya, jo task chahta hai. `COALESCE` us country ko sambhalta hai jiski saari bookings free hain.

## Code likho

Uske baad seedha `COUNT(*)` aur `SUM` safe hai. Doosra tab `EXISTS` se poochhta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Nepal aur Bhutan dono ko bookings 1 aur 2 milti hain: 40000 + 42000 = 82000, to naam se Bhutan pehle aata hai.

> **Note:** Ek booking haath se check karo: wo apni har country ke neeche ek hi baar aani chahiye.

**Time complexity:** distinct list banane mein `S` stops sort hote hain, `O(S log S)`. Phir har booking apne package ki kuch countries se judti hai aur result group hota hai.
