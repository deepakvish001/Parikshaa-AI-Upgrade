## Samasya

**Barcode ke wo tukde gino jo 15 se divide hote hain.**

```text
Input   Output
12075   5
```

`12075` me sirf `0` aur `5` par khatam hone wale chal sakte hain. `0` par `120` aur `0` chalte hain. `5` par `12075`, `075` aur `75`. Kul 5.

## Samasya samjho

- Tukda matlab paas paas ke digits ka block.
- Aage ke zeros allowed hain.
- Same dikhne wale tukde alag jagah par alag gine jaate hain.

> **Note:** Jawab karib 5 billion tak ja sakta hai, to 32 bits me nahi aata.

## Hal tak pahuncho

### Example 1: do zeros wala chhota code

`3060` lo. 0 wale ends position 2 aur 4 par hain. Position 2 par `30` aur `0` chalte hain. Position 4 par `3060`, `060`, `60` aur `0` chalte hain. Jawab 6.

**Kyun ye example?** Ek hi end ke liye kai starts chalte hain, aur wo theek same remainder wale cut points hain.

### Brute force

Har start lo aur number mod 15 rakhte hue aage badhao. 100000 digits par ye karib 5 billion steps hain.

### Optimal

Number 15 se tabhi divide hota hai jab 3 aur 5 dono se ho. 5 ke liye aakhri digit 0 ya 5 chahiye. 3 ke liye digit sum 3 ka multiple ho, yaani tukde se pehle aur baad ke prefix sums ka remainder same ho. To left se right padho, har remainder ke prefixes ki ginti rakho, khaali wala bhi, aur digit 0 ya 5 ho to current remainder ki ginti jodo.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:barcode-pieces-divisible-by-fi-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: table ko khaali se shuru karna aur pehle digit se shuru hone wale tukde kho dena.

**Divisor ko aise hisson me todo jinka apna aasaan rule ho.**
