## Samasya

**Passengers ka wo order chuno jisme shuru me sabse kam coins lagein.**

```text
Input   Output
4       9
10 2
2 3
9 6
5 8
```

(2, 3) aur (5, 8) coins badhate hain aur pehle aate hain. Phir (9, 6) aur (10, 2) ghatate hain. Sabse badi kami aakhri wale par hai, 9.

## Samasya samjho

- Coins pehle jaate hain, baad me aate hain.
- Jiska `take` kam se kam `give` hai wo baad walon ka nuksaan nahi karta.
- Jawab raaste me mili sabse badi kami hai.

> **Note:** Aakhri balance har order me same hai; sirf sabse neeche wala point badalta hai.

## Hal tak pahuncho

### Example 1: do drawer khaali karne wale

(3, 1) aur (100, 90) lo. Pehle (3, 1) serve karo to 2 neeche aate hain, to doosre ko 102 chahiye. Pehle (100, 90) serve karo to 10 neeche, doosre ko 13 aur pehle ko 100 chahiye. To 100 kaafi hai.

**Kyun ye example?** Kam coins ghatane wala passenger pehle bulane wala nahi hai.

### Brute force

Saare orders try karo. 15 passengers par bhi ye million million se zyada orders hain.

### Optimal

Jo drawer ko chhota nahi karte wo pehle, aur unme sabse chhota `give` pehle, kyunki drawer sirf badhta hai. Uske baad drawer sirf ghatta hai. Ise ulta socho: wo ek tay amount par khatam hota hai aur badhta hai, to wahi niyam `take` par lagta hai. Isliye ghatane walon ko ghatte `take` se bulao. Is order ke khilaf do padosiyon ko swap karne se zaroorat kabhi kam nahi hoti. Order par chalo aur `give` minus kamaya balance ka sabse bada value rakho.

## Code likho

Input padho, `smallestFloat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-coin-float-with-queue-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har passenger ko `give` se ya `give - take` se sort karna.

**Badhane wale pehle apni zaroorat se, ghatane wale baad me apni wapsi se.**
