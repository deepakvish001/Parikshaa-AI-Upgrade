## Samasya

**Ek wagon hatao aur baaki ka order aisa rakho ki total charge sabse kam ho.**

```text
Input   Output
3       6
3 1
1 2
4 4
```

Hours per rupaye se order (1, 2), (4, 4), (3, 1) hai, charges 2, 20 aur 8. (4, 4) uthane se uske 20 bachte hain aur wagon (3, 1) ke 4 ghante bhi, to 30 - 24 = 6.

## Samasya samjho

- Wagon khaali hone tak paisa deta hai.
- Order se finish time badalta hai, hours nahi.
- Crane wagon aur uske hours dono hata deti hai.

> **Note:** Ek wagon hatane ke baad baaki ka best order wahi sorted order rehta hai.

## Hal tak pahuncho

### Example 1: deri jo zyada mehengi hai

(10, 1) aur teen (1, 5) wagons lo. Teen tez wale 1, 2, 3 par khatam hote hain aur 30 lagte hain. Dheema 13 par khatam hota hai aur 13 lagta hai. Pehla tez wagon uthane se uske 5, peeche wale do ke 5 + 5 aur dheeme ka 1 bachta hai, yaani 16. Dheema uthane se sirf 13.

**Kyun ye example?** Apna charge aur uski wajah se hone wali deri dono jodne padte hain.

### Brute force

Har removal aur har order try karo. 12 wagons par bhi ye bahut slow hai.

### Optimal

Padosi `a` aur `b` compare karo: `a` pehle rakhna behtar hai jab `hours[a] * rate[b]` chhota ho `hours[b] * rate[a]` se. To hours per rate se sort karo. Clock ke saath order par chalo aur charges jodo. Wagon `k` hatane se uska apna charge `rate[k] * clock` bachta hai aur `hours[k]` guna baad wale saare wagons ke rates. Sabse badi bachat rakho aur ghata do. 64 bit use karo.

## Code likho

Input padho, `smallestFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:unload-wagons-with-one-free-cr-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse bade apne charge wala wagon uthana aur deri bhool jaana.

**Job ki keemat uska apna kharcha plus wo kharcha hai jo wo doosron se karwata hai.**
