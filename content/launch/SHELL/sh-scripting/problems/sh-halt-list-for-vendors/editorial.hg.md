## Samasya

**Kin stations par halt kam se kam `k` minute hai, wo kitne hain, aur unka total halt kitna hai?**

```text
Input       Output
3 5         Bhopal
2 Itarsi    Jhansi
10 Bhopal   2 17
7 Jhansi
```

Yahan `k`, `5` hai. Itarsi par sirf `2` minute hain, to wo chhoot jaata hai. Bhopal `10` aur Jhansi `7` ke saath print hote hain, count `2` aur total `17`.

## Samasya samjho

- Naam mein spaces ho sakte hain, to halt ke baad ka sab kuch naam hai.
- `k` ke barabar halt kaafi hai.
- Kuch na chune jaane par bhi aakhri line print hoti hai.

> **Note:** loop khatam hone ke baad bhi totals bache rehne chahiye.

## Hal tak pahuncho

### Example 1: chhoti list

`k` ko `3` maano. Line `3 Old Ganj` se `h=3` aur `name=Old Ganj` milta hai; `3` kam se kam `3` hai, to print karo, `count` `1` aur `total` `3`. Line `2 Ara` kuch nahi badalti. Line `8 Mau` se `count` `2` aur `total` `11` hota hai.

**Kyun ye example?** ek naam mein do words the aur ek halt bilkul `k` tha.

### Brute force

Pehle loop se har line array mein rakho aur doosre loop se chhaanto. Sahi hai, par saari lines bina wajah memory mein rehti hain.

### Optimal

`while read -r h name` har baar ek line leta hai aur input khatam hone par rukta hai. `read` ke aakhri variable ko line ka poora baaki hissa milta hai, to naam pura rehta hai. `-r` option backslashes ko waisa hi rakhta hai. `-ge` se test karo, print karo aur jodo. Loop script ka apna input padhta hai, to wo usi shell mein chalta hai aur totals bache rehte hain.

## Code likho

Input padho, jawab nikalo, aur print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `cat | while read` likhna; tab loop subshell mein chalta hai aur script ant mein `0 0` print karti hai.

**Loop ke variables baad mein chahiye to use bina pipe ke input do.**
