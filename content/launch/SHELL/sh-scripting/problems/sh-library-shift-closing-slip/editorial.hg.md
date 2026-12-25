## Samasya

**Shift pehli badi failure par kaise ruke aur phir bhi hamesha apni slip print kare?**

```text
Input     Output
1         shift 1: done=3 missed=0 last=m1
1 3       exit=0
m1 2
take m1
take m1
give m1
```

`apply` ke teeno calls chal jaate hain: do copies jaati hain aur ek wapas aati hai. Loop khatam hota hai, subshell 0 se exit karta hai, aur trap teen done actions print karta hai.

## Samasya samjho

- Fail hua `take` ya `give` poori shift khatam karta hai, fail hua `try` nahi.
- Slip ke baad wala status wahi hai jisne shift khatam ki.

> **Note:** `((x++))` tab status 1 deta hai jab `x` 0 tha, aur `set -e` use failure maanta hai.

## Hal tak pahuncho

### Example 1: beech mein kati shift

Maano code `k` ki koi copy nahi, aur actions `try k`, `give k`, `take k`, `take k` hain. `try` `if` ke andar fail hota hai, isliye script aage badhti hai aur `missed` 1 hai. `give k` chalta hai. Pehla `take k` wahi copy le jaata hai. Doosra `take k` 3 lautata hai; ye saadi command hai, to `set -e` subshell khatam karta hai. Trap chalta hai aur done 2, missed 1, last `k` print karta hai, status 3 hi rehta hai.

**Kyun ye example?** loop poora nahi hua phir bhi slip aa gayi.

### Brute force

Har `apply` ke baad check likho, aur har `exit` se pehle slip print karo. Chal jaata hai, par bahar jaane ke teen raaste hain, aur naya raasta bhoolna aasaan hai.

### Optimal

Dono kaam shell se karwao. `set -e` fail hui saadi command par subshell ko usi status se khatam karta hai. `trap '...' EXIT` har exit par chalta hai: normal ant, `exit K`, ya failure. `try` wali call `if` ke andar rakho, jahan failure allowed hai. Counters global rakho taaki trap unhe dekh sake, aur trap ka text single quotes mein likho taaki values chalte waqt padhi jaayein, set karte waqt nahi.

## Code likho

Input padho, `run_shift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total m) hai aur extra space O(total m) hai.

Aam galti: slip ko loop ke baad print karna; phir ruki hui shift kuch print nahi karti.

**Aakhri baat `EXIT` trap mein rakho, aakhri line par nahi.**
