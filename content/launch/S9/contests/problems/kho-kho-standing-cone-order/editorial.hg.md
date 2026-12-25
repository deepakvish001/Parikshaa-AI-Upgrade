## Samasya

**Bahut se range flips ke baad har sawaal ke liye k-we khade cone ka square batao.**

```text
Input     Output
3 4       2 7 13 -1
2 6
5 9
12 13
1 4 8 9
```

Runs ke baad blocks 2 se 4, 7 se 9 aur 12 se 13 bachte hain. 4th cone doosre block ka pehla, square 7 hai.

## Samasya samjho

- Cone odd baar palatne par khada rehta hai.
- Squares ek billion tak hain, to squares par array nahi ban sakta.
- Har sawaal alag hai aur kuch nahi badalta.

> **Note:** Do barabar end points apne aap ek doosre ko kaat dete hain.

## Hal tak pahuncho

### Example 1: do overlapping runs

Runs 1 se 4 aur 3 se 6. Points 1, 3, 5, 7. Blocks: squares 1 se 2 aur 5 se 6. 3rd khada cone square 5 hai.

**Kyun ye example?** Isse dikhta hai ki overlap leta rehta hai aur blocks seedhe sorted points se aate hain.

### Brute force

Square dar square palto aur khade wale jama karo. Lane me ek billion squares ho sakte hain.

### Optimal

Flips ki parity theek har l aur har r + 1 par badalti hai. In 2n points ko sort karne par parity point 1 se 2 tak, 3 se 4 tak, aur aage bhi odd hai. Har block tak cones ki chalti ginti rakho. Sawaal ke liye pehla block binary search karo jiska total k tak pahunche, aur uske andar jao.

## Code likho

Input padho, `standingCones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-standing-cone-order-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: jodne se pehle repeat points hata dena, jisse parity bigad jaati hai.

**Flips me sirf parity matter karti hai, aur parity sirf siron par badalti hai.**
