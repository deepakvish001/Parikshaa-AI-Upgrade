## Samasya

**Ek jagah par sabse zyada kitni mats hain, aur utni mats wala total area batao.**

```text
Input     Output
3         3 1
0 0 4 4
2 2 6 6
3 1 5 3
```

Pehli do mats 2 se 4 wala square share karti hain. Teesri mat usme sirf x = 3 se 4 aur y = 2 se 3 tak aati hai. To thickness 3 ka area 1 hai.

## Samasya samjho

- Mat do opposite corners se di jaati hai.
- Area square units me hai aur 10^18 tak ja sakta hai.
- Sirf area wale regions ginte hain, to chhoone wale edges kuch nahi jodte.

> **Note:** Coordinates kitne bhi bade hon, edges floor ko zyada se zyada 999 × 999 cells me kaatte hain.

## Hal tak pahuncho

### Example 1: do alag crossings

Mats (0, 0, 2, 2), (1, 0, 3, 2), (10, 0, 12, 2) aur (11, 0, 13, 2) lo. x edges 0, 1, 2, 3, 10, 11, 12, 13 hain. 1 se 2 aur 11 se 12 wale cells ki thickness 2 hai, har ek ka area 2. Jawab 2 aur 4.

**Kyun ye example?** Best thickness do baar aati hai, to dono tukde jodne padte hain.

### Brute force

Saare edges par kaato aur har cell ke liye saari mats check karo. 500 mats par ye karib 500 million checks hai.

### Optimal

Padosi edges ke beech ke cell me har jagah thickness same hai. To har coordinate ko uske rank se badlo. Har mat ke liye difference grid me neeche-baayen corner par 1, door wali sides ke do corners par -1 aur sabse door wale corner par 1 jodo. Rows aur phir columns par prefix sums se har cell ki thickness milti hai. Asli width aur height se multiply karo, aur sabse badi value ka sum rakho.

## Code likho

Input padho, `thickest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thickest-pile-of-mats-on-floor-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: compressed width lagana, jo hamesha 1 hoti hai, ya area ke liye int lena.

**Ginne ke liye coordinates compress karo, par naapne ke liye asli wale lagao.**
