## Samasya

**Har doctor ke liye 31 March ki bookings aur dekhe gaye patients gino, aur collect hua paisa jodo.**

## Samasya samjho

Result mein kaunsi rows aayengi, ye `doctors` tay karta hai. `appointments` sirf numbers deta hai, aur kisi doctor ki us din ek bhi appointment na ho, ye ho sakta hai.

> **Note:** Har condition se do sawaal pucho: kya wo doosri table ki matching rows tay karti hai, ya result ki bachne wali rows?

## Hal tak pahuncho

1. Ek doctor jiski seen aur missed dono visits hain. **Kyun ye example?** Counts alag hain, to ek `COUNT` dono ka kaam nahi kar sakta.
2. Ek doctor jiski visits sirf doosre dinon ki hain. **Kyun ye example?** `WHERE` mein date test is doctor ko mita deta hai.
3. Ek doctor jiski saari visits cancel hui. **Kyun ye example?** Doctor ko 0 ke saath rehna chahiye.

Date tay karti hai ki kya match hoga, isliye wo `ON` mein jaati hai. Status tay karta hai ki har column kya ginega, isliye wo `CASE` ke andar jaata hai. Khaali set ka `SUM` NULL hota hai, isliye `COALESCE` lagao.

## Code likho

Pehli query join karke aggregate karti hai. Doosri pehle din ke totals banati hai, phir totals ko join karti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Asha ki us din 3 rows hain: 3 booked, 2 seen, 800 collected. Chitra ki ek row hai jisme sab NULL hai: har `CASE` NULL deta hai, to counts 0 hain aur `COALESCE` sum ko 0 bana deta hai.

Samay lagbhag dono tables ka ek scan, grouping aur final sort hai: `O((D + A) log(D + A))`, jahan `D` doctors aur `A` appointments hain, join ke liye index use hota hai.

**Aam galtiyan:** date ko `WHERE` mein rakhna; cancelled rows ko `WHERE` mein hataana; patients ginne ke liye `fee` count karna.
