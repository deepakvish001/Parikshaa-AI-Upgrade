## Samasya

**Kaunse do functions counter ke liye train number check karte hain aur kiraya print karte hain?**

```text
Input        Output
3            1 12952 2798
12952 1384   2 4A12 INVALID
4A12 100     3 12004 130
12004 20     TOTAL 2928
```

`12952` mein paanch digits hain, to kiraya `2798`. `4A12` chhota hai aur usmein letter hai. `12004` `20` km jaata hai, jo `50` maana jaata hai, yaani `130`. Dono kiraye milkar `2928`.

## Samasya samjho

- `valid_train` sirf apne status se bolta hai.
- `fare` sirf apne output se bolta hai.
- Dono script ke saath ek hi shell mein chalte hain, to unke variables `local` hone chahiye.

> **Note:** `return` kiraya nahi le ja sakta, kyunki status sirf `255` tak jaata hai.

## Hal tak pahuncho

### Example 1: do requests

`33333 10` par `valid_train` pattern match karke `0` return karta hai, to `then` branch chalti hai. `fare 10` distance ko `50` karke `130` print karta hai. `3333 10` par pattern fail hota hai, function `1` return karta hai, aur `fare` call hi nahi hota.

**Kyun ye example?** isme dono tarah ke jawab aur minimum distance dikhte hain.

### Brute force

Pehle length, phir loop mein har character check karo. Loop variable `local` ho to sahi hai, par ek sawaal ke liye bahut lines hain.

### Optimal

`case` pattern poore word ko compare karta hai, to `[1-9]` ke baad chaar `[0-9]` saare rules ek saath keh dete hain. Match par `0` return karo, warna `1`. `fare` mein distance ko `local` mein rakho, zaroorat ho to `50` karo, aur jod ko `echo` karo. Script use `cost=$(fare "$km")` se pakadti hai.

## Code likho

Input padho, `valid_train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `valid_train` ke andar `local` ke bina `i` se loop chalana; script ka request number badal jaata hai aur lines ke number galat ho jaate hain.

**Haan ya na ke liye status, value ke liye output, aur andar ki har cheez `local`.**
