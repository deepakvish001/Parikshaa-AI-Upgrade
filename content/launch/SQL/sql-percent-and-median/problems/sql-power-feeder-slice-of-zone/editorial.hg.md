## Samasya

**Wo feeders list karo jo apne zone ke November units ka kam se kam ek chauthai uthate hain, zone aur poore city me unke hisse ke saath.**

## Samasya samjho

Har feeder ke liye teen numbers chahiye: apne units, zone ka total aur city ka total. Sirf `GROUP BY zone` karoge to feeder wali rows kho jaayengi.

> **Note:** Hissa utna hi sahi hota hai jitna uska denominator. Divide karne se pehle bolkar batao ki total me kaun si rows hain.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 me North 1000 units deta hai aur city 2000. Canal Road ke 400 units North ka 40% hain par city ka 20%. Spare Line list me nahi aata. Kuch units wala chhota feeder bhi list se bahar hota, lekin uske units dono totals me gine jaate.

Isliye teen kadam me kaam karo. Pehle entries jodkar har feeder ki ek row banao. Phir window se totals lagao: zone ke liye `SUM(units) OVER (PARTITION BY zone)` aur city ke liye `SUM(units) OVER ()`. Filter sabse aakhir me.

Usi query me `WHERE` window function se pehle chalta hai, isliye jaldi filter karne se city total chhota ho jaata hai.

## Code likho

Divide `100.0` se karo, kyunki integer division `37.5` ko `37` bana deta hai. Chauthai wala rule poore numbers se check karo, `4 * units >= zone_units`, to rounding ki dikkat nahi hoti. Doosre tab me totals grouped subqueries aur join se bante hain.

[[code-tabs]]

## Jaancho aur seekho

Jaancho: theek 25% wala feeder (list me rehta hai), 0 total wala zone, bina padhe meters, aur 31 October ya 1 December ki entries.

**Time complexity:** ek join aur grouping, phir zone window ke liye sort: `E` entries aur `F` feeders ke liye `O(E + F log F)`.

**Common mistakes:** city total se pehle filter lagana, integer division, aur month ki condition bhool jaana.
