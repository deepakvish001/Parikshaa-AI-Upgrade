## Samasya

**Ring ka wo turn batao jisse dhone ka total distance sabse kam ho.**

```text
Input       Output
5           1 2
3 4 5 1 1
```

Sample 1 me chaar parcels ka door 2 jagah aage hai aur aakhri ka 1 jagah. 2 se ghumane par sirf 1 step bachta hai.

## Samasya samjho

- Parcel ka offset `(d[i] - i) mod n` hai: bina ghumaye uska door clockwise kitni door hai.
- `s` se ghumane ke baad offset ghere par `x - s` ho jaata hai.
- Offset `x` ka cost `min(x, n - x)` hai.

> **Note:** Sirf har offset ke parcels ki ginti matter karti hai, ye nahi ki wo kis shelf par hain.

## Hal tak pahuncho

### Example 1: chaar jagah wali ring

Offsets 0, 1, 1, 3 maan lo. `s = 0` par costs 0, 1, 1, 1 hain, total 3. `s = 1` par offsets 3, 0, 0, 2 hote hain aur total phir 3. `s = 2` par 2, 3, 3, 1, total 5. Best 3 hai, `s = 0` par.

**Kyun ye example?** Isme do turns ka tie hai, aur offsets ghere ke dono taraf hain.

### Brute force

Har turn try karo aur har parcel ka distance jodo. 10^5 parcels par ye 10^10 operations hain.

### Optimal

`s` ko 1 badhane par har offset 1 ghatta hai. Offsets 1 se `n // 2` 1 saste hote hain. Offset 0 aur `(n + 1) // 2` se upar wale offsets 1 mehenge. Odd ring par beech wala offset same rehta hai. Har group ghere par ek range hai, to counts ko do baar likh kar liye gaye prefix sum se uska size turant milta hai. `s = 0` ke total se shuru karo aur turn dar turn badlav jodo.

## Code likho

Input padho, `bestTurn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turn-the-ring-of-shelves-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: odd ring par even wala rule lagana, jabki wahan ek offset badalta hi nahi.

**Jab har shift ka jawab chahiye, to dekho ki ek aur shift se kya badalta hai.**
