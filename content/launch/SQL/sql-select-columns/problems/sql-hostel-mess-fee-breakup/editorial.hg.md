## Samasya

**Alag alag fee slips ki list do: food charge, fixed Rs 150 ke saath total, aur total ka teesra hissa.**

Pehle sample mein roll 1 aur 2 dono ne Rs 90 par 30 din khaya, isliye ek row (2700, 2850, 950.0) dono ke liye hai.

## Samasya samjho

Teeno columns calculate hote hain. Repeat results par se hataye jaate hain, students par se nahi.

> **Note:** `DISTINCT` poori selected row ko dekhta hai. Wo sirf pehle column se juda nahi hai.

## Hal tak pahuncho

Pehle do columns seedha arithmetic hain. Teesra 3 se divide karta hai. **Kyun ye example?** 2425 ka total 3 mein baanto to 808.33 aata hai. `/ 3` likhne par do poore numbers divide hote hain aur 808 aata hai, to `ROUND` ke paas pahunchne se pehle hi paise chale jaate hain. `/ 3.0` fraction rakhta hai.

Ab repeats socho. Rs 90 par 20 din aur Rs 60 par 30 din alag inputs hain, par dono ka food charge 1800 hai. Slips barabar hain, isliye sirf ek aani chahiye.

## Code likho

`SELECT` ke turant baad `DISTINCT` likho. Doosri query pehle distinct food charges leti hai aur baaki unse banati hai.

[[code-tabs]]

## Jaancho aur seekho

Roll 4 par dry run: 0 din se 0, total 150, instalment 50.0. Fixed charge phir bhi lagta hai.

**Time complexity:** `n` rows ka ek scan, aur repeats hatana, jo SQLite ek temporary sorted structure se `O(n log n)` mein karta hai.

**Common mistakes:** 3.0 ki jagah 3 se divide karna; `ROUND` mein 2 na likhna; sirf input columns ke repeats hatana.
