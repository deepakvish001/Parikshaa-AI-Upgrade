## Samasya

**Sabse chhote n wala fraction m / n batao jo dikhaye gaye rate par round hota hai.**

```text
Input   Output
1       19 7
2 37
```

Rate 0.37 ke liye range 0.365 se 0.375 tak hai. Usme aane wala pehla fraction 7 / 19 hai.

## Samasya samjho

- Neeche wala sira range me hai, upar wala nahi.
- Rate 0 ka jawab 1 me se 0 hai.
- Reports bahut hain, to har ek jaldi honi chahiye.

> **Note:** Saare numbers poore rehte hain. Float ye nahi bata paata ki fraction sire ke kis taraf hai.

## Hal tak pahuncho

### Example 1: ek place wale 0.3 ki range

Range 5/20 se 7/20 tak hai. Koi poora number fit nahi. Poora hissa 0 hai, to ulta karo: 20/7 se zyada aur zyada se zyada 20/5. Number 3 fit hota hai, to jawab ulat kar 1/3 banta hai, yaani 3 me se 1.

**Kyun ye example?** Ek hi ulat se dikh jaata hai ki sire kaise badalte hain.

### Brute force

n = 1, 2, 3 aise try karo. Rate 0.000000001 ke liye ek report me lagbhag 670 million steps lagte hain.

### Optimal

Range me poora number ho to uska bottom sabse chhota hai. Warna range do poore numbers ke beech hai. Neeche wala ghatao aur dono siron se 1 ko divide karo. Siron ka order ulta hota hai, aur khula-band bhi. Nayi range ka sabse simple fraction hamara jawab deta hai. Numbers Euclid ke algorithm ki tarah chhote hote hain.

## Code likho

Input padho, `fewestTrials` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-trials-behind-rounded-r-run]]

Time complexity O(q · k) hai aur extra space O(1) hai.

Aam galti: range ulti karne ke baad ye bhool jaana ki kaunsa sira khula hai.

**Sabse chhota denominator continued fractions se milta hai, ginti karke nahi.**
