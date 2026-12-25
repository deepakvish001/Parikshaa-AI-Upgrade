## Samasya

**Aise pyramid ke `k` sabse chhote wazan batao jisme har box upar wale se bhaari hai, aur zyada se zyada `2k - 1` boxes tolo.**

```text
Input                 Output
9 4                   2 3 4 5
2 7 3 8 12 5 4 9 10
```

Box 1 liya, phir box 3, phir box 7, phir box 6. Box 2 ka wazan 7 hai, to uske neeche kuch bhi kaam ka nahi.

## Samasya samjho

- Kram sirf upar se neeche wale raaste par pakka hai.
- Alag taraf ke do boxes me koi bhi bhaari ho sakta hai.
- Limit `k` ke saath badhti hai, `n` ke saath nahi.

> **Note:** Box numbers ka kram wazan ke kram ke baare me kuch nahi batata.

## Hal tak pahuncho

### Example 1: saat boxes wala pyramid

Wazan 1, 6, 2, 9, 8, 3, 7 aur `k = 3`. Box 1 tolo aur le lo. Boxes 2 aur 3 tolo: halka box 3 hai, wazan 2, use lo. Boxes 6 aur 7 tolo. Candidates 6, 3 aur 7 hain, to 3 lo. Jawab 1 2 3, paanch weighing me.

**Kyun ye example?** Isse dikhta hai ki purana candidate intezaar karta hai jab search doosri taraf neeche jaati hai.

### Brute force

Saare `n` boxes tolo aur sort karo. `k` bahut chhota ho tab bhi 70000 tak weighing lagti hain.

### Optimal

Koi box apne upar wale se pehle nahi liya ja sakta, kyunki upar wala halka hai. Isliye agla sabse halka box hamesha kisi liye gaye box ke theek neeche hota hai. Inhe candidates kaho aur min-heap me rakho. Sabse chhota pop karo, uska wazan jawab me jodo, phir uske do children tolkar push karo. `k`-ve box ke neeche tolne se pehle ruk jao. Top par ek weighing aur pehle `k - 1` liye gaye boxes par zyada se zyada do, kul `2k - 1`.

## Code likho

Input padho, `lightestBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lightest-boxes-in-pyramid-stac-run]]

Time complexity O(k log k) hai aur extra space O(k) hai.

Aam galti: sirf abhi liye gaye box se neeche jaana, aur purana halka candidate kho dena.

**Heap wale tree me agla sabse chhota hamesha tumhare paas maujood cheezon ke kinare par hota hai.**
