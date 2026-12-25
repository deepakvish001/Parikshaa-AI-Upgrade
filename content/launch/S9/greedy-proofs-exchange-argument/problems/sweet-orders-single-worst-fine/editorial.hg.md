## Samasya

**Banane ka aisa kram chuno ki sabse bada ek fine sabse chhota ho.**

```text
Input   Output
2       2
3 3 1
2 4 5
```

Order 1 se shuru karne par order 2, 1 minute late hota hai, fine 5. Order 2 se shuru karne par order 1, 2 minute late hota hai, fine 2.

## Samasya samjho

- Fines jude nahi jaate; sirf sabse bada ginta hai.
- Har order ka apna rate `w` hai.
- Shuru kiya order poora karke hi agla liya jaata hai.

> **Note:** Yahan na pehle wada kiya order pehle sahi hai, na sabse mehnge rate wala pehle.

## Hal tak pahuncho

### Example 1: jaldi wade wala ek sasta order

Orders (t 4, d 4, w 1) aur (t 4, d 5, w 10). Sasta pehle: 10 × 3 = 30. Mehnga pehle: 1 × 4 = 4. Jawab 4 hai.

**Kyun ye example?** Jiska wada pehle tha use rukna chahiye, kyunki usme late hona sasta hai.

### Brute force

Saare kram try karo. 20000 orders par ye namumkin hai.

### Optimal

Haan ya na wala sawaal poochho: kya har fine zyada se zyada F ho sakta hai? Order i ke liye matlab C − d zyada se zyada F / w, yaani use d + floor(F / w) tak taiyaar hona hai. Ab sirf deadlines bachi. Deadlines ke saath sabse pehli deadline pehle banana best hai: do padosi ulte kram me hon to unhe badalne par dono time par rehte hain, kyunki pair ka baad wala ab wahan khatam hota hai jahan pehle wala hota tha, aur uski deadline badi thi. To sort karke chalta hua jod jaancho. F chale to har bada F bhi chalega, isliye F par 0 se sabse bade rate guna total time tak binary search karo.

## Code likho

Input padho, `smallestWorstFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-orders-single-worst-fine-run]]

Time complexity O(n log n · log F) hai aur extra space O(n) hai.

Aam galti: F ki upar wali had 10^9 jaisi chhoti rakhna.

**Sabse bada kharcha chhota karna ho, to uski value maante hi wo aksar deadlines ban jaata hai.**
