## Samasya

**Sabse kam tukde batao jinki bandhi hui chain 0 se L tak jaaye.**

```text
Input    Output
3 10 2   3
0 4
2 7
3 10
```

Pehla tukda 4 tak jaata hai. Agla 2 ya usse pehle shuru ho, to sirf 2 se 7 chalega. Uske baad 3 se 10 kaafi jaldi shuru hota hai aur end tak pahunchta hai.

## Samasya samjho

- Gaanth ko kam se kam `k` saanjhi lambai chahiye, sirf chhoona kaafi nahi.
- Mala point 0 se shuru ho; wo `L` ke aage nikal sakti hai.
- Tukde na hilte hain na katte hain.

> **Note:** k saanjha karna sirf chhoone se sakht hai, to sabse door wala overlap karta tukda bhi shayad kaam na aaye.

## Hal tak pahuncho

### Example 1: ek behtar tukda jo abhi bandh nahi sakta

L = 9 aur k = 2, tukde 0 se 3, 1 se 6 aur 2 se 9. Reach 3 se agla 1 tak shuru ho, to 6 milta hai. 6 se agla 4 tak shuru ho, to 2 se 9 bandhta hai. Teen tukde.

**Kyun ye example?** Sabse lamba tukda pehle wale ke liye der se shuru hota hai, use baad ki gaanth ka intezaar karna padta hai.

### Brute force

Bandh sakne wale tukdon ke jode search karo. 40000 tukdon par ye karib 1.6 billion jode hain.

### Optimal

Maano mala R par khatam hai. Shuru me R = 0 hai, jahan pehla tukda 0 se shuru hona chahiye. Agla tukda wahi bandh sakta hai jo R - k ya pehle shuru ho aur R ke baad khatam ho. Aise sabme sabse door khatam hone wala lo. Ye safe kyun hai? Koi bhi best mala lo aur uske agle tukde ko is tukde se badlo. Ye usse pehle khatam nahi hota, to baad ka har tukda ab bhi bandh sakta hai, aur ginti wahi rehti hai. R sirf badhta hai, to R - k bhi, isliye left end se sorted tukdon par ek pointer kaafi hai.

## Code likho

Input padho, `fewestPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:marigold-strings-knot-overlap-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse door wale ka intezaar karne ke bajaye har fit hone wala tukda baandh lena.

**Overlap ka niyam sirf ye badalta hai ki agla kaun allowed hai; phir bhi sabse door wala hi lo.**
