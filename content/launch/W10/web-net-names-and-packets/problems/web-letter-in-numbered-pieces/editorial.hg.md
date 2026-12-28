## Samasya

**Numbered pieces milkar kaunsa text banate hain, ya kaunse numbers kabhi nahi aaye?**

```text
Input     Output
2         boil-milk-stir-well
4 4       missing 2
3 -stir
1 boil
4 -well
2 -milk
3 2
3 ice
1 add
```

Pehli recipe mein 1 se 4 tak saare numbers hain, isliye chaaron texts usi order mein padhe jaate hain. Doosri mein piece 3 aur 1 aaye, 2 nahi aaya.

## Samasya samjho

- Kaunse numbers hone chahiye ye `total` batata hai; arrivals ki ginti nahi.
- Copy ka text wahi hota hai, isliye dono mein se koi bhi rakho, farq nahi padta.

> **Note:** Har page kholne par yahi hota hai. Bada data kai chhote packets mein chalta hai, aur TCP (RFC 9293) bytes ko number deta hai taaki receiver unhe order mein rakh sake.

## Hal tak pahuncho

### Example 1: ek chhota note

`total = 3` lo aur arrivals `2 -tea`, `3 -now`, `2 -tea`, `1 make`. Jagahen banti hain khaali, `-tea`, khaali; phir `-now` jagah 3 bharta hai; copy se kuch nahi badalta; `make` jagah 1 bharta hai. 1 se 3 tak padho: `make-tea-now`.

**Kyun ye example?** teen pieces ke liye chaar arrivals aaye, phir bhi jawab sahi hai.

### Brute force

Har number ke liye saare arrivals mein dhoondho. 20000 pieces aur 40000 arrivals par ye 800 million baar dekhna ho sakta hai.

### Optimal

Piece par likha number hi uski jagah hai. `total` khaali jagahon wala array banao aur har text ko uske number ki jagah par likho. Phir 1 se `total` tak ek baar chalo aur khaali jagahen note karo. Koi khaali na ho to texts jod do.

## Code likho

Input padho, `joinPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total + k) hai aur extra space O(total) hai.

Aam galti: Pieces ko seedhe `sort()` se lagana. JavaScript tab unhe text ki tarah compare karta hai, aur piece 10 piece 2 se pehle aa jaata hai. `sort` ko rule do, `(a, b) => a[0] - b[0]`, ya sort karo hi mat.

**Piece ki jagah uska number batata hai, uske aane ka time nahi.**
