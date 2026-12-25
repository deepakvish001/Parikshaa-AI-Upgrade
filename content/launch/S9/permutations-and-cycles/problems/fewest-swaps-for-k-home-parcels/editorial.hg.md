## Samasya

**Wo kam se kam swaps batao jinke baad kam se kam k parcels apni shelf par hon.**

```text
Input               Output
9 4                 2
2 1 4 3 6 7 8 9 5
```

Rings ki lengths 2, 2 aur 5 hain. Dono chhoti rings ek ek swap leti hain aur do do parcels deti hain, to 2 swaps me 4 parcels.

## Samasya samjho

- `p[i]` shelf `i` wale parcel ki sahi jagah hai.
- Jin parcels me `p[i] = i` hai wo kisi swap se pehle hi home hain.
- Ant me k se zyada parcels home hon to bhi theek hai.

> **Note:** Sab kuch sort nahi karna, isliye kaunsi ring kholte hain ye matter karta hai.

## Hal tak pahuncho

### Example 1: rings ke hisse

3 aur 4 length ki rings lo, kuch bhi home nahi, k = 5. 3 wali ring 2 swaps me poori karo: 3 parcels home. 4 wali ring se do aur chahiye: 2 swaps. Kul 4 swaps.

**Kyun ye example?** Isse dono tarah ki keemat dikhti hai: poori ring ek swap sasti hai, adhoori nahi.

### Brute force

Level dar level saare swaps try karo jab tak k parcels home na hon. Arrangements n! ki tarah badhte hain, to ye sirf bahut chhote n par chalta hai.

### Optimal

Shelf se sahi shelf tak arrows permutation ko rings me todte hain. Ek swap ring ko todkar ek parcel home bhej sakta hai; 2 wali ring par wo dono ko bhejta hai. To s swaps me zyada se zyada s parcels home aate hain, aur har poori hui ring par ek extra. L length ki ring L-1 swaps me poori hoti hai aur L parcels deti hai. Zyada se zyada rings poori karne ke liye sabse chhoti pehle lo. Jab agli ring baaki zaroorat se lambi ho, to theek utne swaps kharch karo. Rings ko length se ginne par sort ki zaroorat nahi.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-swaps-for-k-home-parcel-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse lambi ring se shuru karna kyunki usme sabse zyada galat parcels hain.

**Har poori ring ek muft parcel hai, to chhoti rings pehle poori karo.**
