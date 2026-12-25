## Samasya

**Har us snack ya drink ka item aur price dikhao jo 30 ya usse kam ka hai aur stock me hai.**

Sample me Samosa (15) aur Lassi (25) chune jate hain. Cold coffee 45 ka hai, aur Thali aur Upma meal hain.

## Samasya samjho

Teen rules hain aur teeno sach hone chahiye. Sirf pehle rule ke andar chunav hai: snack ya drink.

> **Note:** SQL `AND` ko `OR` se pehle hal karta hai, jaise guna jod se pehle hota hai. Brackets ke bina `a OR b AND c` ka matlab `a OR (b AND c)` hai.

## Hal tak pahuncho

Ek paneer roll socho: snack, daam 55, stock me. Ye offer me nahi hona chahiye. Ab bina brackets wali query padho: "snack, ya (drink aur sasta aur stock me)". Roll snack hai, isliye andar aa jata hai.

**Kyun ye example?** Mehenga snack wahi row hai jo batati hai ki brackets kahan lagenge. Mehenga drink to tooti query bhi bahar kar deti hai.

## Code likho

Category ke chunav ko brackets me rakho, phir price aur stock ki conditions `AND` se jodo. `IN ('snack', 'drink')` ko alag brackets nahi chahiye.

[[code-tabs]]

## Jaancho aur seekho

Kinare test karo: price 30 andar hai, 31 bahar, aur price 0 andar. Sweet kabhi offer me nahi aata, isliye sirf meal hatane ke bajay wo categories likho jo chahiye.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

**Aam galtiyan:** `OR` ke aas paas brackets bhoolna, "30 ya kam" ke liye `<` lagana, aur `category <> 'meal'` likhna.
