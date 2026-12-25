## Samasya

**Sibling parts ka kram chuno taaki farsh sabse kam lage.**

```text
Input     Output
4         9
1 2 3 6
1 1 3
```

Part 3 ka peak 9 hai aur wo 3 chhodta hai, part 2 ka peak 2 aur 2, to part 3 pehle.

## Samasya samjho

- Bana hua child parent banne tak farsh par rehta hai.
- Parent ko apna area tab chahiye jab saare children wahin pade hain.
- Siblings poore poore, ek ke baad ek bante hain.

> **Note:** Farsh karib 4·10^13 tak ja sakta hai.

## Hal tak pahuncho

### Example 1: do children

Maan lo child A ka peak 10 hai aur wo 2 chhodta hai, child B ka peak 8 aur wo 7 chhodta hai. Pehle A phir B me 10 lagta hai. Pehle B phir A me 7 + 10 = 17.

**Kyun ye example?** Jo oonche peak ke baad kam chhodta hai use jaldi karna chahiye.

### Brute force

Har part par children ka har kram aazmao. Ye children ki ginti me factorial hai.

### Optimal

Leaves se upar chalo, yaani part n se 1 tak, kyunki parents ke number chhote hain. Kisi part ke har child ka peak `p` aur bacha `s` hai. Do padosi A aur B compare karo: `max(pA, sA + pB)` aur `max(pB, sB + pA)`. Pehla bada nahi hota jab `pA − sA ≥ pB − sB`. To children ko `p − s` se sort karo, bada pehle. Unpar chalo, ghera hua area rakho, aur aakhir me part ka apna area jodo.

## Code likho

Input padho, `leastFloor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toran-workshop-least-floor-spa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf peak se sort karna.

**Jo zyada maange aur kam chhode use pehle karo.**
