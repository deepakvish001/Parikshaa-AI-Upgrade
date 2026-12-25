## Samasya

**Records ko boxes mein pack karke sirf gayab records wapas kaise laayein?**

```text
Input                   Output
5                       pack may: 2
put s1 ravi two books   show s1: empty
put s1 asha no dues     list may: s1/asha s1/ravi
pack s1 may
show s1
list may
```

`s1` ke dono records `may` mein pack hokar hat jaate hain, isliye shelf dikhane par `empty` aata hai. Box ki list mein `asha` `ravi` se pehle hai.

## Samasya samjho

- Box har record ki shelf uske path mein yaad rakhta hai.
- Kholne se box kabhi nahi hat-ta aur maujood record kabhi nahi badalta.

> **Note:** `nullglob` ke bina bina match wala `*.txt` saada text reh jaata hai aur ek record jaisa dikhta hai.

## Hal tak pahuncho

### Example 1: aadha box wapas

Shelf `k` par `n` aur `m` rakho aur box `z` mein pack karo. Ek naya `n` rakho. Ab `z` kholo: `shelves/k/n.txt` hai, `shelves/k/m.txt` nahi, isliye ginti 1 hai. `--skip-old-files` wala `tar` sirf `m` likhta hai. Shelf par purana `m` aur naya `n` dikhta hai, aur box abhi bhi dono list karta hai.

**Kyun ye example?** isse dikhta hai ki ginti aur files ek hi niyam par chalti hain.

### Brute force

Har box ko ek extra folder mein kholo, phir gayab files ek ek karke copy karo. Chalta hai, par har baar folder banana aur saaf karna padta hai.

### Optimal

`nullglob` ke saath `shelves/S/*.txt` ka array khaali shelf ke liye khaali hota hai, aur pehle se naam ke order mein hota hai. `-C` se `tar` ko `shelves` ke andar ke naam do, taaki box mein `S/NAME.txt` rahe; files pack hone ke baad hi hatao. Kholne ke liye pehle wo members gino jo maujood nahi, phir `--skip-old-files` se kholo. List ke liye `tar -tzf` ka output sort karo aur `%.txt` se `.txt` kaato. `mktemp -d` folder mein kaam karo aur `EXIT` trap mein use hatao.

## Code likho

Input padho, `do_pack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: `--skip-old-files` ke bina kholna, jo chup chaap purana text naye par likh deta hai.

**Archive folder mein likhe usse pehle poochho ki wahan pehle se kya hai.**
