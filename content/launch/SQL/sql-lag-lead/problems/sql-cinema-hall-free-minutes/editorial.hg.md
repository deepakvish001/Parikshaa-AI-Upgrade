## Samasya

Har chalne wale show ke liye, usi din usi hall ke agle show se pehle ke khali minute nikalo. Sample 1 me 10:00 wala show 12:30 par khatam hota hai aur agla 13:00 par hai, to jawab 30 hai.

## Samasya samjho

Is baar har row **aage** dekhti hai. Agla show usi screen ka, usi date ka ho, aur cancelled na ho.

> **Note:** Cancelled rows window chalne se pehle hatni chahiye. Baad me filter karoge to koi cancelled show "agla show" ban sakta hai.

## Hal tak pahuncho

**Kyun ye example?** Shows socho: 09:00, 12:00 (cancelled), 15:00, aur ek agli subah. Dono jaal ek saath dikhte hain.

- `WHERE status = 'on'` cancelled shows hata deta hai.
- `PARTITION BY screen_no, date(starts_at)` har hall ke har din ki alag timeline banata hai.
- `ORDER BY starts_at, show_id` order pakka karta hai, chahe start time same ho.
- `LEAD(starts_at)` agli row padhta hai. Aakhri row par NULL aata hai, to poora expression NULL.

Minute ke liye do `julianday()` values ka farak lo, 1440 se multiply karo aur round karo, kyunki seedha result decimal hota hai. Phir `runtime_min` ghatao.

## Code likho

Tabs me `LEAD` wala tareeka hai, aur ek jo shows ko number deta hai aur har number ko agle se left join karta hai.

[[code-tabs]]

Join ko `LEFT JOIN` hi rakho, warna har din ka aakhri show gayab ho jayega.

## Jaancho aur seekho

Aadhi raat ke baad wala show, ek hi time ke do shows, overlap (negative) aur unknown runtime try karo.

**Time complexity:** ek sort, `O(N log N)`, phir ek pass. Numbered join bhi sort karta hai aur phir rows milata hai.

**Takeaway:** partition batata hai ki "agla" kahan tak dhoondhna hai.
