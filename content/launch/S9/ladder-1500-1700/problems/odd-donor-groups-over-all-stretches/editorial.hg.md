## Samasya

**Saare stretches par odd baar aane wale codes ki ginti jodo.**

```text
Input       Output
5           25
1 2 1 3 2
```

`1 2 1 3 2` me code 1 8 stretches me odd hai, code 2 9 me aur code 3 8 me. Sum 25.

## Samasya samjho

- Jodiyan phenkne par theek wahi codes bachte hain jinki ginti odd hai.
- Stretch uske start aur end se tay hota hai.
- Alag jagah ke stretches alag gine jaate hain.

> **Note:** n + 1 cut points hote hain: pehle donor se pehle, donors ke beech, aur aakhri ke baad.

## Hal tak pahuncho

### Example 1: do same cards aur beech me doosra

5, 7, 5 lo. Code 5 ke liye cuts par ginti 0, 1, 1, 2 hai, to do cuts odd aur do even: 4 stretches. Code 7 ke liye 0, 0, 1, 1: phir 4. Sum 8.

**Kyun ye example?** Dono 5 wala stretch dikhata hai ki code maujood hokar bhi kuch nahi jodta.

### Brute force

Har start lo, stretch badhao aur odd codes ka set rakho. Ye karib 5 billion steps hain.

### Optimal

Dono sums ko palto: har code ke liye wo stretches gino jahan wo odd hai. Stretch ke andar ginti = end tak ginti minus start se pehle ginti. Wo odd tab hai jab dono ki parity alag ho. To agar n + 1 cut points me `odd` cuts tak ginti odd hai, to code `odd * (n + 1 - odd)` jodta hai. Parity sirf is code ke cards par badalti hai, to unke beech ke har odd block ki length jodo.

## Code likho

Input padho, `totalOdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:odd-donor-groups-over-all-stre-run]]

Time complexity O(n + G), G is the largest code hai aur extra space O(n + G) hai.

Aam galti: odd baar aane wale code ke aakhri card ke baad wala block bhool jaana.

**Har value ko alag gino, aur "andar odd" ko "dono siron par alag parity" me badlo.**
