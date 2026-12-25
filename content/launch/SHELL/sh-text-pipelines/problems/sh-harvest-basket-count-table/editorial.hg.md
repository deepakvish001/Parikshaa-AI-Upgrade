## Samasya

**Alag tokriyon ki har ginti ke liye, kitne pickers ki wahi ginti hai?**

```text
Input     Output
4         1 2
ravi 1    2 1
meena 1
ravi 2
sonu 7
```

Do pickers ki ek tokri hai aur ek picker ki do, isliye count 1 wali line pehle aati hai.

## Samasya samjho

- Tokri matlab picker aur tag ka jodaa.
- Wahi jodaa kai lines par ho tab bhi ek hi tokri hai.

> **Note:** `uniq -c` sirf aas paas wali lines dekhta hai, isliye uska input har baar sorted hona chahiye.

## Hal tak pahuncho

### Example 1: do round mein ginti

Log `p 4`, `q 4`, `p 4`, `p 6`, `r 1`, `r 2` lo. Repeat lines hataane par `p 4`, `p 6`, `q 4`, `r 1`, `r 2` bachte hain. Naam rakhne par `p, p, q, r, r` milta hai, aur pehli ginti batati hai ki `p` ka 2, `q` ka 1 aur `r` ka 2 hai. Sirf numbers 2, 1, 2 rakhe jaate hain. Sort karne par 1, 2, 2, aur doosri ginti batati hai ki ek picker ka 1 hai aur do pickers ka 2. Isliye `2 2` `1 1` se pehle print hota hai.

**Kyun ye example?** ismein repeat scan bhi hai aur ek tag do pickers ka bhi.

### Brute force

Har picker ke liye poore log mein uski lines khojo, aur phir har count ke liye wahi khoj dohrao. Hazaron pickers par log hazaron baar padha jaata hai.

### Optimal

`sort -u` repeat scans hataata hai aur ek picker ki lines saath rakhta hai. `cut` naam rakhta hai aur `uniq -c` use ginta hai. Ab naam ki zaroorat nahi, to `awk` number rakhta hai. Ye numbers naam ke order mein hain, isliye doosre `uniq -c` se pehle phir sort hote hain. Aakhir mein columns palat kar, har ek par numeric key se sort karte hain.

## Code likho

Input padho, `tally` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Doosre `uniq -c` se pehle sort bhoolne par wahi count kai lines par print hota hai.

**Ginti ke har round ko apna sort chahiye.**
