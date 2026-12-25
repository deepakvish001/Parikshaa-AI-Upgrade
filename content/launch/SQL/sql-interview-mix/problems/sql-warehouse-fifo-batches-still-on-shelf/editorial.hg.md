## Samasya

**Har product ke batches ko uske total shipments se sabse purane pehle khatam karo aur batao kya bacha.**

## Samasya samjho

Shipments par loop ki zaroorat nahi. FIFO ko sirf ye chahiye ki total kitne units gaye aur wo number batches ki queue mein kahan padta hai.

> **Note:** Batches ko ek number line par ek ke baad ek rakha socho. Shipments us line ko left se mitate hain.

## Hal tak pahuncho

10, 20 aur 15 ke batches lo aur 25 shipped. **Kyun ye example?** Isme teeno cases hain: khali, thoda use hua aur poora bacha.

Running sums 10, 30, 45 hain. Running sum minus shipped -15, 5, 20 hai. Batch mein wahi number bachta hai, par 0 se kam nahi aur apni `qty` se zyada nahi: 0, 5, 15.

## Code likho

Join se pehle `outward` ko `sku` wise total karo, taaki join batches repeat na kare. Window mein tie-break ke liye `batch_id` chahiye: warna ek date ke batches ka running sum same ho jaata hai. SQLite mein do argument wale `MAX` aur `MIN` value ko seema mein rakhte hain.

Totals par `LEFT JOIN` lagao aur gayab total ko `COALESCE` se 0 karo, kyunki jo product kabhi ship nahi hua uska sab kuch bacha hai. Aakhir mein 0 units wali rows hata do, isse khali aaye batches bhi nikal jaate hain.

[[code-tabs]]

## Jaancho aur seekho

Koi shipment nahi, over-shipment, khali batch aur ek date ke do batches try karo. **Time complexity:** har product ka sort aur ek grouping, `N` rows par lagbhag `O(N log N)`.
