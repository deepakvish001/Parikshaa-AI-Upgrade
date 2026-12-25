## Samasya

Shor wale scan log ko periods mein badlo, har ek ki start aur end date ke saath.

## Samasya samjho

Ye type 2 slowly changing dimension hai. Period ek hi bin wale dino ka lagataar run hai. Jo scans kuch nahi badalte wo gayab hone chahiye, aur purane bin par lautna naya period hai.

**Kyun ye example?** Isme ek dobara scan, asli moves aur ek kabhi na hila product hai.

> **Note:** Teeno steps ka order maayne rakhta hai. Din tay karne se pehle repeats hataoge to periods alag aayenge.

## Hal tak pahuncho

1. Har product aur date ki aakhri row rakho.
2. `LAG` se ek row peeche dekho. Har product ki pehli row rakho, aur har wo row jahan `bin IS NOT prev_bin`. `IS NOT` NULL-safe "alag hai" hai. Pehli row ka apna test chahiye, kyunki wahan `LAG` NULL deta hai aur pehla bin NULL ho to unchanged lagega.
3. Ab sirf change points bache hain, isliye date ka `LEAD` hi har period ka end hai.

Step 2 se pehle `LEAD` lagaya to period us scan par khatam hoga jisne kuch badla hi nahi.

## Code likho

Pehla tab change points rakhta hai. Doosra do row numbers ke difference se runs dhoondhta hai; `PARTITION BY` NULL bins ko saath rakhta hai, isliye alag case nahi chahiye.

[[code-tabs]]

## Jaancho aur seekho

Test karo: A, B, A; usi din wapas hua move; shuru, beech aur end mein NULL; aur late entry.

**Time complexity:** `N` rows ke kuch sorts, `O(N log N)`.

> **Note:** `GROUP BY sku, bin` ek bin ki dono visits ko jod deta hai aur periods ek dusre par chadh jaate hain.
