## Samasya

**Log ki kaunsi lines kisi alert ke `B` lines pehle ya `A` lines baad tak hain?**

```text
Input                    Output
1 1                      09:05 INFO papers out
09:00 INFO doors open    09:10 ALERT phone rang
09:05 INFO papers out    09:15 INFO quiet again
09:10 ALERT phone rang
09:15 INFO quiet again
09:20 INFO halfway
```

Ek hi alert `09:10` par hai; ek line pehle aur ek baad milakar teen lines print hoti hain.

## Samasya samjho

- Alert hai ya nahi, ye sirf time ke baad wala level batata hai.
- Dono numbers alag ho sakte hain, isliye pehle aur baad alag maange jaate hain.
- `--` line log mein jump dikhati hai.

> **Note:** `grep` apne context flags se match ke aas paas ki lines bhi dikha sakta hai.

## Hal tak pahuncho

### Example 1: Do paas paas ke alerts

`B` 1 aur `A` 0 lo, chhe lines jinmein line 3 aur 5 alert hain. Pehla alert line 2 aur 3 chunta hai. Doosra line 4 aur 5 chunta hai. Ye chhoote hain, kyunki line 4 line 3 ke baad hai, to grep line 2 se 5 ek block mein bina `--` ke print karta hai. Agar doosra alert line 6 hota to line 5 aur 6 chuni jaati, line 4 chhoot jaati, aur blocks ke beech `--` aata.

**Kyun ye example?** Isse chhoone wale aur alag blocks ka fark dikhta hai.

### Brute force

Bash array mein log rakh sakte ho. Har alert ke padosi mark karo, phir array par chalkar marked lines print karo aur har jump par `--` jodo. Code bahut hai aur bash mein dheema hai.

### Optimal

`-B "$1"` pehle ki lines jodta hai aur `-A "$2"` baad ki. grep overlap aur chhoone wali ranges ko jodta hai aur alag ranges ke beech `--` likhta hai, context zero ho tab bhi. Pattern `^[0-9]{2}:[0-9]{2} ALERT( |$)` line ki shuruaat se time, ek space aur level match karta hai, aur uske baad space ya end maangta hai.

## Code likho

Input padho, `show_alerts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(B) hai.

Aam galti: Sirf `ALERT` dhoondhne se messages aur `ALERTS` jaise levels bhi aa jaate hain. `-C` dono taraf same size kar deta hai, aur `-A` `-B` ulta karne se galat padosi dikhte hain.

**Baad ke liye `-A`, pehle ke liye `-B`, aur jo dhoondhte ho use anchor karo.**
