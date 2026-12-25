## Samasya

**Board par kaun se batters aate hain, unke strike rate kya hain aur sabse tez kaun hai?**

```text
Input         Output
Aman 30 20    Aman        | 150.00
Bina 8 6      Charu       | 112.50
Charu 18 16   listed 2
              best Aman
```

Aman ka rate 30 * 100 / 20 = 150 hai aur Charu ka 112.5. Bina 6 balls ke saath bahar hai.

## Samasya samjho

- Limit balls par hai, runs par nahi.
- Zero balls wale batter par kabhi divide nahi karna.
- `%-12s` naam ke right mein jagah bharta hai aur `%7.2f` number ke left mein.

> **Note:** `printf` khud newline nahi lagata; `\n` likho.

## Hal tak pahuncho

### Example 1: Kaante ki takkar

`Kiran 24 12`, `Lata 40 20`, `Manu 50 9` lo. Kiran 200.00 ke saath list hota hai. Lata bhi 200.00 ke saath, jo strictly zyada nahi, to best Kiran hi rehta hai. Manu ki 9 balls hain, wo skip hota hai. Board `listed 2` aur `best Kiran` par khatam hota hai.

**Kyun ye example?** Isme tie bhi hai aur limit se thoda neeche wala batter bhi.

### Brute force

Shell loop har row check kar sakta hai, par shell sirf poore numbers ka bhaag karta hai, to do decimals ke liye extra arithmetic lagta hai aur galti aasaan hai.

### Optimal

Block ke pehle condition `$3 >= 10` lagao. Andar rate nikalo, `printf` se row print karo, count badhao aur best tabhi badlo jab rate strictly zyada ho. `BEGIN` mein best naam `none` rakho; koi row pass na ho to `END` wahi print karta hai.

## Code likho

Input padho, `board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Ball limit mein `>` lagana, best mein `>=`, ya rate ki jagah runs compare karna.

**Filter ke liye pattern, shakal ke liye `printf`, summary ke liye `END`.**
