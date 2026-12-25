## Samasya

**Har blood bank ke liye kisi doosre blood bank tak ka shortest time nikaalo.**

```text
Input    Output
5 5 3    9 6 6
1 2 4
2 3 3
3 4 2
4 5 6
1 5 20
1 4 5
```

Bank 1 se bank 4 9 door hai. Banks 4 aur 5 ke beech 6 minute ki road hai. To answers 9, 6 aur 6 hain.

## Samasya samjho

- Roads dono taraf chalti hain.
- Banks alag crossings par hain.
- Jis hisse me doosra bank nahi, wahan ke bank ko -1 milta hai.

> **Note:** Road times positive hain, aur sum 32 bits se bade ho sakte hain.

## Hal tak pahuncho

### Example 1: beech ki road

Ek line ke dono siron par banks hain, roads 1, 1, 5, 1, 1 ki. Ek search distances 0, 1, 2, 2, 1, 0 deti hai. 5 wali road dono areas ko jodti hai, to candidate 2 + 5 + 2 = 9 hai. Dono banks ko 9 milta hai.

**Kyun ye example?** Faisla karne wali road kisi bank ko chhoti hi nahi, to sirf banks ke paas dekhna kaafi nahi.

### Brute force

Har bank se ek shortest-path search. Hazaaron banks par wahi zameen baar baar chhani jaati hai.

### Optimal

Saare banks ko distance 0 ke saath ek Dijkstra me daalo aur har crossing yaad rakhe ki pehle kaunsa bank pahuncha. Ab kisi bank se uske sabse paas wale saathi tak ka shortest path lo. Kahin wo road `u`, `v` se apne area se doosre area me jaata hai. Wahan `dist[u] + w + dist[v]` us path se lamba nahi, aur ye doosre bank tak ka asli raasta hai. Isliye aisi saari roads ka minimum bilkul sahi hai. Har road ek baar check karo aur value dono owners ko do.

## Code likho

Input padho, `nearestPartner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-other-blood-bank-for-e-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: candidate sirf ek owner ko dena.

**Saare sources se ek search, phir unke areas ki seemaon ko dekho.**
