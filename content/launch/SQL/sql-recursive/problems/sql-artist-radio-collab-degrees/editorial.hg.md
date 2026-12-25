## Samasya

**Ek seed artist se `max_degree` collaboration steps ke andar ke sab artists nikalo, sabse chhoti doori par, bridges ki ginti ke saath.**

## Samasya samjho

Koi table seedha nahi batati ki kaun kiske saath kaam karta hai. Collaboration matlab ek hi released track par do credits.

> **Note:** Pehle edge list banao aur saaf rakho: sirf released tracks, artist khud ke saath nahi, har jodi ek baar. Baad ki galtiyan aasani se dikhti hain.

## Hal tak pahuncho

**Kyun ye example?** Pehle sample mein ek artist tak do raaste hain (do bridges), aur ek artist jo ek step zyada door hai.

`credits` ko `track_id` par khud se join karo, artists alag hon, aur `DISTINCT` jodiyan rakho: do saajhe gaane, ya ek gaane par do roles, do edges nahi banne chahiye.

Phir seed se chalo, har step par `degree` mein 1 jodo. Collaboration dono taraf hai, to walk aage-peechhe hamesha ghoom sakti hai. `degree < max_degree` use rokta hai, aur `MIN(degree)` asli degree chunta hai. Minimum ke bina artist har raaste ki lambai par dobara aata hai.

`bridges` ke liye har artist ko uske edges se phir jodo aur sirf ek degree kareeb wale padosi rakho.

## Code likho

Edge list pehle se dono taraf ki hai, kyunki self-join (A, B) aur (B, A) dono deta hai.

[[code-tabs]]

Doosra tab path string saath rakhta hai taaki raasta kisi artist ko dobara na le. Chalta hai, par har raasta banata hai, isliye chhote `max_degree` par hi safe hai.

## Jaancho aur seekho

Unreleased track, do gaanon wali jodi, double role, `max_degree` 0, bina track wala seed aur khali seed check karo.

**Time complexity:** jodiyan banane ka kharch har track ke (credits) ke square ka jod hai; walk zyada se zyada `V * max_degree` rows rakhti hai aur har ek ke edges dekhti hai, lagbhag `O(max_degree * E)`.

**Sabse chhoti degree ke liye rukne ka niyam aur `MIN` dono chahiye.**
