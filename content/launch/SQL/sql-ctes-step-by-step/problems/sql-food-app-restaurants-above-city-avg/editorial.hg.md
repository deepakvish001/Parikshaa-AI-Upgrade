## Samasya

**Wo restaurants dhoondo jinka average billed order apne city ke average billed order se zyada hai.**

## Samasya samjho

Dono average ek hi order set se aane chahiye: delivered, aur amount pata ho. Comparison strict hai, aur city ka average order ke hisaab se hai.

> **Note:** Average ka average nikalo to 1 order wale chhote kitchen ko utna hi weight milta hai jitna 500 orders wale busy kitchen ko.

## Hal tak pahuncho

Ek city lo jahan ek restaurant ke 8 orders 100 ke hain, doosre ka 1 order 300 ka aur teesre ka 1 order 500 ka. **Kyun ye example?** Orders ki ginti barabar nahi hai, isliye "city average" ke dono matlab alag ho jaate hain. Order ke hisaab se 1600 / 10 = 160 hai aur dono chhoti jagah pass hoti hain. Teeno averages ka average 300 hai, aur tab sirf teesra pass hota hai.

To jawab ko naam wale steps me banate hain:

1. `billed`: wahi orders jo gine jaate hain, city aur name ke saath.
2. `per_restaurant`: har restaurant ka average.
3. `per_city`: har city ka average, phir se `billed` se.

Filter sirf ek baar likha gaya, step 1 me, aur aage ke dono steps usi ko use karte hain. Yahan CTE ka asli fayda yahi hai: dono average alag raaste par ja hi nahi sakte.

## Code likho

Step 2 ko step 3 se `city` par join karo, `>` se filter karo, aur rounding sirf aakhri `SELECT` me karo.

[[code-tabs]]

## Jaancho aur seekho

Aisi city check karo jisme ek hi restaurant ho: uska average city average ke barabar hota hai, isliye wo kabhi list me nahi aata. Jis restaurant ke saare bills NULL hain wo step 1 me hi nikal jaata hai. **Time complexity:** orders aur restaurants ka ek join aur do groupings, `N` orders ke liye lagbhag `O(N log N)`.
