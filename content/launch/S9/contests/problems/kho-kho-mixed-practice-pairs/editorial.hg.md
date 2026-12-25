## Samasya

**Aise player pairs gino jinke school alag hon aur village bhi.**

```text
Input   Output
4       2
1 1
1 2
2 1
2 2
```

6 pairs me se do ka school same, do ka village same, aur dono kisi ka nahi. To 2 pairs bachte hain.

## Samasya samjho

- Dono shartein poori honi chahiye.
- Pair me order nahi hota.
- Ids sirf batate hain ki kaun kiske barabar hai.

> **Note:** Karib paanch billion pairs ho sakte hain, isliye total ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen players, do ek jaise

Players (1,1), (1,1), (2,2). Saare pairs: 3. Same school: 1. Same village: 1. Dono same: 1. To 3 - 1 - 1 + 1 = 2.

**Kyun ye example?** Isse dikhta hai ki judwa pair do baar ghatta hai aur use ek baar wapas aana chahiye.

### Brute force

Har do players milao. 100000 players me ye paanch billion checks hain.

### Optimal

Players ek-ek padho. School, village aur (school, village) ke counts rakho. Naya player pehle walon sabse pair banata hai, same school aur same village wale chhodkar, aur dono wale do baar ghate the, to wapas jodo.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-mixed-practice-pairs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono same wale pairs wapas jodna bhool jaana.

**Kharab pairs gino, aur dhyan rakho kya do baar gina.**
