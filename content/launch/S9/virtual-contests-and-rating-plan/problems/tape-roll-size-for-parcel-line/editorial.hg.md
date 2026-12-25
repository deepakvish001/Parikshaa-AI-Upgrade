## Samasya

**Wo roll lambai chuno jisse rolls aur holder sabse saste padein, aur total aur lambai batao.**

```text
Input   Output
3 1 2   18 3
2 3 2
```

Lambai 3 se 7 par totals 18, 23, 22, 26 aur 22 hain. Sabse chhota lambai 3 par hai.

## Samasya samjho

- `a[i]` ek hi tukde me lagta hai, to bachi tape barbaad hoti hai.
- `F` har roll ki fees hai; `H` roll size ke har metre par ek baar lagta hai.
- Kul lambai S chhoti hai, zyada se zyada 200000.

> **Note:** Total L ke saath ek disha me nahi chalta aur usme kai local gaddhe hain, to binary aur ternary search fail hote hain.

## Hal tak pahuncho

### Example 1: lamba roll jo madad nahi karta

Parcels ko 4, 3, 4 chahiye. L = 5 par har parcel naya roll leta hai: 3 rolls. L = 6 par bhi 3 rolls, bas mehnge. L = 7 par pehle do ek roll baant lete hain: 2 rolls.

**Kyun ye example?** Rolls sirf kuch lambaiyon par badalte hain, to total uchhalta hai.

### Brute force

200000 tak lambaiyon me har ek ke liye saare 100000 parcels par chalo: 20 billion steps.

### Optimal

S lambai ki line par har parcel ka end mark karo aur har position ke liye us par ya usse pehle wala aakhri end rakho. Position p se shuru hone wala roll p + L ki rakhi value par khatam hota hai. To ek lambai me har roll ka ek step lagta hai. Lagatar do rolls milaakar L se zyada use karte hain, to rolls zyada se zyada karib 2S / L hain. Saare L par ye kul karib S log S hai.

## Code likho

Input padho, `bestRoll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tape-roll-size-for-parcel-line-run]]

Time complexity O(S log S) hai aur extra space O(S) hai.

Aam galti: total ko L se bhaag dekar rolls ki ginti maanna. Ye barbaad tape ko bhool jaata hai.

**Jab L badhne par blocks ki ginti ghatti hai, to har L try karna sasta hai.**
