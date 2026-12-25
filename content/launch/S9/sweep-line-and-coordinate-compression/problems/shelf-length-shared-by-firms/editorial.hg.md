## Samasya

**Shelf ki wo lambai batao jis par kam se kam k alag firms ke parcels hain.**

```text
Input    Output
3 2      4
1 0 6
2 4 10
1 5 8
```

Firm 1 ke parcels 0 se 6 aur 5 se 8 hain, milakar 0 se 8. Firm 2 ka 4 se 10 hai. Dono firms 4 se 8 tak hain, yaani 4 cm.

## Samasya samjho

- Parcel nishaan l se r tak dhakta hai, to uski lambai r - l hai.
- Sirf alag firms gini jaati hain, parcels nahi.
- Sirf chhoone wale do parcels koi lambai share nahi karte.

> **Note:** Jawab 10^9 se zyada kabhi nahi hota, to saada integer kaafi hai.

## Hal tak pahuncho

### Example 1: ek lamba parcel aur usi firm ka ek chhota

k = 2 lo. Firm 1 ke paas 0 se 9 aur 2 se 3 hain. Firm 2 ke paas 5 se 12 hai. Merge ke baad firm 1 bas 0 se 9 hai. Events: 0 par +1, 5 par +1, 9 par -1, 12 par -1. Do firms 5 se 9 tak hain, to jawab 4 hai.

**Kyun ye example?** Chhota parcel doosri firm nahi ban sakta, aur lambe wale ko chhota bhi nahi kar sakta.

### Brute force

Shelf ko sab siron par kaato aur har tukde ke liye har parcel dekh kar firms ka set banao. 30000 parcels par ye ek arab se zyada checks hain.

### Optimal

Aam sweep parcels ginta hai, firms nahi. Ise sweep se pehle theek karo: firm aur start se sort karo, aur har firm ke parcels ko bina overlap wale tukdon me merge karo. Ab har firm kisi point par zyada se zyada 1 jodti hai. Tukdon se +1 aur -1 events banao, sweep karo, aur jab kam se kam k maujood the tab pichhle event se doori jodo.

## Code likho

Input padho, `sharedLength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shelf-length-shared-by-firms-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: merge hue tukde ka end dono me se bade ke bajay aakhri parcel ka end rakhna.

**Jab ginti alag groups ki ho, to pehle har group ko saaf karo, phir sweep karo.**
