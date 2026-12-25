## Samasya

**Har station ke dry, light, heavy aur failed din ek hi line mein gino.**

## Samasya samjho

Result mein har station ki ek row hai, har reading ki nahi, aur chaar ginti columns mein hain. Bands aapas mein takraate nahi: 63 light hai aur 64 heavy.

> **Note:** Bina reading wala station bhi dikhna chahiye, isliye `stations` left side par hai.

## Hal tak pahuncho

1. Ek din 63 mm aur ek din 64 mm. **Kyun ye example?** Ye line ke dono taraf check karta hai.
2. Ek station jisne kabhi reading nahi bheji. **Kyun ye example?** Ye join aur failed ginti dono ko saath test karta hai.

`WHERE` filter yahan kaam nahi aata, kyunki har column ko alag filter chahiye. Iske bajaye saari joined rows rakho aur har column ko khud faisla karne do: `SUM(CASE WHEN condition THEN 1 ELSE 0 END)` tabhi 1 jodta hai jab row uske type ki ho.

Phanda doosre example mein hai. `LEFT JOIN` chup station ko ek padded row deta hai, aur usme `rain_mm` NULL hota hai. Sirf `rain_mm IS NULL` check karoge to ek failed din dikhega. Saath mein `r.station_id IS NOT NULL` bhi zaroori rakho.

## Code likho

Pehla tab join karke ginta hai. Doosra pehle `readings` ko ginta hai aur summary ko join karta hai; wahan `COALESCE` gayab ginti ko 0 banata hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Amboli ki readings 0, 120 aur 85 se 1 dry aur 2 heavy din milte hain. Bhor ke 2 light aur 1 failed hain.

**Time complexity:** `readings` ki primary key `station_id` se shuru hoti hai, isliye har station ki rows index search se milti hain. Phir grouping unhe ek baar jodti hai, `O(N)`, aur stations ko sort karne ka kharcha `O(S log S)` hai.

**Ek group, kai sawaal: har column ko apna CASE do.**
