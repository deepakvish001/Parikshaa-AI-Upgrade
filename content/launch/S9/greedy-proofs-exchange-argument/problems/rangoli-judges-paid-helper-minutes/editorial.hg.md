## Samasya

**Helper ke minute sabse kam paise me kharido taaki har rangoli apne judge se pehle ho jaaye.**

```text
Input     Output
3         7
4 5 3 2
5 7 8 3
3 9 1 2
```

Judge ke kram me pehli 4 par khatam hoti hai. Doosri 9 par hoti, to pehli ke 2 minute 3 rupaye me kharide jaate hain. Teesri 1 minute late hai aur uska apna minute 1 rupaye ka hai.

## Samasya samjho

- Kisi rangoli ka kharida minute us par aur baad ke har judge ke kaam aata hai.
- Kisi rangoli ko `h` se zyada minute nahi mil sakte.
- Saare offers kharidne par bhi late ho to `-1`.

> **Note:** Jo rangoli late hai, zaroori nahi ki usi ko chhota karo.

## Hal tak pahuncho

### Example 1: pehle ka ek sasta offer

Rangoliyan (t 10, d 10, c 1, h 6) aur (t 10, d 15, c 9, h 9). Doosre judge par wo 5 minute late hai. Pehli 6 minute 1 rupaye me deti hai, to wo 5 deti hai.

**Kyun ye example?** Sirf late rangoli ko chhota karne me 45 lagte.

### Brute force

Har rangoli ke liye kharide minutes ki har ginti try karo. Ye (h + 1)^n ki tarah badhta hai.

### Optimal

Deadlines hon to rangoliyan deadline ke kram me banao; do ulte padosiyon ko badalne se koi late nahi hota. Ab us kram me chalte hue time jodo. Jab wo abhi wali rangoli ka d paar kare, to ab tak bani rangoliyon me se minute kharidne padenge, kyunki sirf wahi is finish time ko khiskate hain. Unme se koi bhi theek ek minute bachata hai, is judge ke liye aur baad walon ke liye bhi. To sabse sasta pehle kharido. Heap har offer ko uske daam aur bache hisse ke saath rakhta hai; aadha istemaal hua offer wapas jaata hai. Heap khaali ho aur ab bhi late ho, to ye ho hi nahi sakta.

## Code likho

Input padho, `leastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-judges-paid-helper-min-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf abhi late wali rangoli ko chhota karna.

**Late ho rahe ho to pehle chhodi gayi sabse sasti bachat kharido.**
