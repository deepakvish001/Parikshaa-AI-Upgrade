## Samasya

**Pahalwanon ko kam se kam groups me baanto ki group ke andar koi lot number kisi doosre ko divide na kare.**

```text
Input         Output
5             4
12 3 4 2 12
```

Chain 2, 4, 12, 12 ke chaaro members alag hone chahiye, aur chaar groups kaafi hain.

## Samasya samjho

- Barabar numbers ek doosre ko divide karte hain.
- Divisibility aage badhti hai: a, b ko aur b, c ko divide kare to a, c ko bhi karta hai.
- Sirf groups ki ginti poochi hai.

> **Note:** Chain ek lower bound deti hai. Chain length se label karne par wo bound mil jata hai, to wahi jawab hai.

## Hal tak pahuncho

### Example 1: ek number ke neeche do branch

Numbers 2, 6, 10, 30, 30, 7 lo. 2 ko label 1 milta hai, 6 aur 10 ko label 2. 30 ki do copies ko label 3 aur 4. 7 ko label 1. Chaar groups kaafi hain.

**Kyun ye example?** Do chains alag beech ke numbers se guzarkar 30 par milti hain, jahan copies jud jati hain.

### Brute force

Sort karo, phir har pahalwan ke liye pehle ke sabko dekhkar sabse lambi chain dhoondho. Sabse bade size par lagbhag 5 billion checks lagte hain.

### Optimal

Kisi bhi chain ke saare members ko alag groups chahiye. Ab har pahalwan ko us group me daalo jiska number us par khatam hone wali sabse lambi chain ki length hai. Agar ek group ke do me se ek doosre ko divide kare to doosre ki chain lambi hoti, jo ho nahi sakta. To jawab sabse lambi chain hai. `below[v]` rakho, yaani v ke proper divisors me sabse achhi chain. Har maujood value ki chain `below[v] + count[v]` hai; use saare multiples tak bhejo. V tak ki sab values ke multiples lagbhag V log V lete hain.

## Code likho

Input padho, `fewestGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:practice-groups-no-lot-divides-run]]

Time complexity O(n + V log V), V the largest number hai aur extra space O(V) hai.

Aam galti: dohraye number ko ek baar ginna, ya sirf sabse paas wale multiple tak bhejna.

**Sabse kam antichains sabse lambi chain ke barabar hote hain.**
