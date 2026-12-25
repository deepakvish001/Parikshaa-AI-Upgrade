## Samasya

**Wo total time nikaalo jab theek ek courier andar hota hai.**

```text
Input   Output
3       9
1 6
4 9
12 15
```

Pehli do visits 4 se 6 tak overlap karti hain, to wo 2 minute nahi ginte. Unka baaki hissa 3 aur 3 deta hai, aur teesri visit 3 aur.

## Samasya samjho

- Visit `l_i r_i` ka matlab hai `l_i` se `r_i` tak ka time.
- Print hone wala number minutes ki lambai hai, couriers ki ginti nahi.
- Visits kisi bhi order me aa sakti hain.

> **Note:** Same minute par jaana aur aana zero lambai ka gap banata hai, isliye unka order jawab nahi badalta.

## Hal tak pahuncho

### Example 1: ek lambi visit aur do chhoti

Visits (0, 10), (2, 4) aur (3, 6) lo. Moments 0, 2, 3, 4, 6, 10 hain aur gaps me ginti 1, 2, 3, 2, 1 hai. Sirf pehle aur aakhri gap me ginti 1 hai: 2 + 4 = 6.

**Kyun ye example?** Teen visits ek jagah milti hain, to pairs wale seedhe formulas yahan galat ho jaate hain.

### Brute force

Timeline ko har aane aur jaane ke minute par kaato. Har gap ke liye saari visits check karke cover karne wali gino. 40000 visits par ye karib 3 billion checks hai, bahut slow.

### Optimal

Couriers ki ginti sirf aane aur jaane ke minutes par badalti hai. Har entry par `+1` aur har exit par `-1` likho, aur minute se sort karo. List par chalo: jo count tumhare paas hai wo current moment se pehle ke poore gap ka count hai. Agar wo 1 hai to gap jodo. Phir change lagao.

## Code likho

Input padho, `watchMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:godown-guard-single-courier-mi-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: overlaps ko pair by pair ghataana. Teen courier saath hon to wahi minute ek se zyada baar ghat jaata hai.

**Do padosi events ke beech kuch nahi badalta, isliye har gap ko ek hi baar judge karo.**
