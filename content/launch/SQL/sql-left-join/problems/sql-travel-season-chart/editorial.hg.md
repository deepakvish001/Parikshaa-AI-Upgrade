## Samasya

**Destinations aur months ka poora chart bharo, zero wali rows samet.** Sirf maujood data join karne se khali month kabhi nahi dikhega.

## Samasya samjho

Output ki har row ek jodi (destination, month) hai. Teen cheezein gayab ho sakti hain: jodi ka koi tour na ho, tour ki koi booking na ho, ya tour ki saari bookings cancelled hon.

> **Note:** Aakhri do ka jawab same hona chahiye: tour departure bhi gina jaata hai aur khali bhi.

## Hal tak pahuncho

1. April mein Coorg ka koi tour nahi. **Kyun ye example?** Row phir bhi chahiye, isliye pehle `CROSS JOIN` se grid banta hai.
2. 2 active bookings wala tour. **Kyun ye example?** Isse 2 joined rows banti hain, isliye tours ko `COUNT(DISTINCT ...)` chahiye.
3. Aisa tour jiski ek hi booking cancelled hai. **Kyun ye example?** `cancelled_on` par `WHERE` use hata dega.

**Optional table ki har condition `ON` mein jaati hai.** Doosra `JOIN` bhi `LEFT` hona chahiye: wahan inner join pehle wale ko bekaar kar deta hai.

## Code likho

Pehle grid, phir us month ke tours, phir active bookings, aur jodi par group karo. Doosra tab pehle har tour ka summary banata hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein March ka Coorg tours 11 aur 12 se judta hai; booking 103 `ON` mein fail hoti hai, to travellers 4 + 2 = 6.

**Time complexity:** grid mein `D·M` rows hain. Kaam ka index na ho to har row `T` tours scan karti hai, phir bookings lookup se judti hain aur group hoti hain, lagbhag `O(D·M·T + B log B)`. `substr` ki jagah date range likho to `(dest_id, start_date)` wala index madad karta hai.
