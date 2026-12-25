## Samasya

**Har seat code ko row letters aur seat number mein todo, aur seats ko chalne ke order mein lagao.**

## Samasya samjho

`'AA-12'` se row `AA` aur seat 12 milni chahiye. Standing tickets ki seat nahi hoti, isliye wo bahar rehte hain.

> **Note:** Jab kisi hisse ki length badal sakti ho, to fixed position par kabhi mat kaato. Separator par kaato.

- `seat_no` ek number hai.
- Row, phir seat, phir `ticket_id` se sort karo.

## Hal tak pahuncho

1. `'B-1'` aur `'AA-4'`. **Kyun ye example?** Dono mein hyphen alag position par hai.
2. Seats `E-2` aur `E-10`. **Kyun ye example?** Text ki tarah `'10'`, `'2'` se pehle aata hai.

`instr(seat_code, '-')` hyphen ki position deta hai, maan lo `p`. Row pehle `p - 1` characters hain: `substr(seat_code, 1, p - 1)`. Seat `p + 1` se aakhir tak hai. `CAST(... AS INTEGER)` use asli number banata hai, tabhi sorting sahi hoti hai.

Ek galat raasta jo aasaan lagta hai, wo hai `ORDER BY seat_code`: jab tak kisi row mein seat 10 na aaye, tab tak sab sorted dikhta hai, aur phir usher galat taraf chal padta hai.

## Code likho

Pehla tab hyphen par kaatta hai. Doosra alag idea lagata hai: characters ke set ke saath `rtrim` aur `ltrim` ek taraf ko chheel dete hain aur doosri bacha lete hain.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein ticket 2 se (`A`, 11) milta hai, aur row `C` mein seat 10, seat 14 se pehle aati hai.

**Time complexity:** ek scan, har ticket par constant string kaam, phir sort, `O(N log N)`. Koi index madad nahi karta, kyunki dono sort keys computed hain.

**Separator par kaato, phir har tukde ko uska sahi type do.**
