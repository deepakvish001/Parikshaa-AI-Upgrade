## Samasya

**Wo requests return karo jinse same theatre aur din ki koi live booking overlap nahi karti.**

## Samasya samjho

Takraav define karna aasaan hai aur khaali hona uska ulta hai. Isliye hum takraav dhoondte hain aur wo requests rakhte hain jahan kuch nahi milta.

> **Note:** Do ranges theek tab overlap karti hain jab `a.start < b.end` aur `b.start < a.end`. Ye ek test har shape cover karta hai.

## Hal tak pahuncho

1. Booking `10:00` se `10:30` aur request `09:00` se `12:00`. **Kyun ye example?** Request khaali time mein shuru hoti hai par poori booking nigal jaati hai.
2. Request theek tab shuru ho jab booking khatam ho. **Kyun ye example?** Ye `<` aur `<=` ke beech faisla karta hai.
3. NULL `status` wali booking. **Kyun ye example?** `NULL <> 'cancelled'` unknown hai, to booking ignore ho jaati. `IS NOT` NULL ko normal value maanta hai.

2 digits ke saath `'HH:MM'` mein likhe times text ki tarah sahi compare hote hain.

## Code likho

Pehli query `NOT EXISTS` use karti hai. Doosri wahi idea anti join se likhti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein request 1 booking 1 se takraati hai aur hat jaati hai. Request 3 sirf cancelled booking se milti hai, isliye bachti hai.

`(theatre, op_date, starts)` par index ho to time complexity lagbhag `O(R log B)` plus us din ki bookings hai; index na ho to `R` requests aur `B` bookings par `O(R·B)` tak.

**Aam galtiyan:** kinaaron par `<=`; sirf request ka start check karna; NULL wale column par `<>`.

**Aage socho:** operations ke beech safai ka time chahiye, to overlap test se pehle har booking ko `time` function se thoda chauda karo.
