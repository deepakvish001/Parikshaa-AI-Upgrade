## Samasya

**Kam se kam booth banao taaki har station ko apni limit ke andar booth mile.**

```text
Input         Output
6 1           1
3 2 3 2 3 0
2
1 2
1 3
1 4
3 5
5 6
```

Station 6 wahan booth majboor karta hai. Station 2 ka purana booth stations 1, 2 aur 4 ki pahunch me hai, to aur kuch nahi chahiye.

## Samasya samjho

- Har station ki apni limit `d_i` hai.
- Bane hue booth free hain aur hilte nahi.
- Raasta upar jaakar neeche aa sakta hai, to ek branch ka booth doosri ke kaam aata hai.

> **Note:** Limits alag hain, isliye sabse urgent station hamesha sabse gehra nahi hota.

## Hal tak pahuncho

### Example 1: do branches ka milna

Station 1 ke bachche 2 aur 3 hain. Station 2 par booth hai, station 3 ki limit 2 aur station 1 ki 1. Station 1 par booth 1 door hai aur need min(1, 2 - 1) = 1, to kaam ho gaya, kuch nahi banta.

**Kyun ye example?** Booth aur intezaar wala station alag branches me hain, jo ek-branch greedy chhod deta hai.

### Brute force

Naye booths ke set chhote se bade aazmao. Das stations par turant chalta hai, aur random tree generator greedy ki durlabh galtiyan pakad leta hai.

### Optimal

Tree ko root karo aur leaves se upar chalo. Booth jitna upar bane utna achha, isliye tabhi banao jab koi intezaar wali limit 0 ho jaaye. Sirf sabse tight limit rakho: jo booth use poora kare wo baaki intezaar walon ko bhi poora karta hai. Subtree ka sabse paas booth bhi rakho, jo ye need poori kar sakta hai.

## Code likho

Input padho, `fewestBooths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-booths-within-own-reach-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: need ko sirf ek child ke booth se check karna.

**Do numbers upar le jao, sabse tight zaroorat aur sabse paas madad, aur aakhri mauke par hi kaam karo.**
