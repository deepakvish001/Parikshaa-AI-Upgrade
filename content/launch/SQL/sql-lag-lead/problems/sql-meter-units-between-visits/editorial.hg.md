## Samasya

Meter ke chalte total se har visit ke units nikalo. Pehle sample me October ka 1350 minus September ka 1200, yaani 150 units.

## Samasya samjho

Har row ko ek doosri row se ek value chahiye: **usi meter** ki pichhli asli reading. Pehli reading ke paas aisi koi row nahi, to uska `units` NULL rehta hai.

> **Note:** "Pichhli" is par depend karta hai ki kaunsi rows bachi hain. Band ghar wali visits peeche dekhne se *pehle* hatao, warna agli visit NULL ghata degi.

## Hal tak pahuncho

**Kyun ye example?** Readings socho: 500, locked, 640. Beech ke gap se "theek upar wali row" aur "aakhri row jisme number hai" ka farak dikhta hai.

1. `WHERE kwh IS NOT NULL` sirf asli readings rakhta hai.
2. `PARTITION BY meter_no` ek meter ko doosre ka number lene se rokta hai.
3. `ORDER BY read_on, reading_id` visits ko time order me rakhta hai. Sirf entry number kaafi nahi, kyunki purani sheets kabhi der se type hoti hain.
4. `LAG(kwh)` ek row peeche ki value laata hai, aur shuru me NULL.

NULL ghatane par NULL aata hai, aur pehli reading ke liye wahi chahiye. `COALESCE(..., 0)` mat lagao, warna poora dial bill ho jayega.

## Code likho

Tabs me window wala version hai aur ek correlated subquery jo peeche ek purani reading dhoondhti hai.

[[code-tabs]]

Aakhri `ORDER BY` phir bhi chahiye: `OVER` ke andar ka order output ke order ka vaada nahi karta.

## Jaancho aur seekho

Band ghar, ek din me do visits, late entry aur badla hua meter (negative units) check karo.

**Time complexity:** meter aur date se sort `O(N log N)`, phir ek pass. Bina index ke subquery wala tareeka har row par table scan kar sakta hai, `O(N^2)`.

**Takeaway:** pehle filter karo, phir apne hi group me peeche dekho.
