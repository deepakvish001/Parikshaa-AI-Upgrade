## Samasya

**Sabse naya telegram pehle, tape ki width par kata hua, har line par number ke saath kaise print karein?**

```text
Input          Output
2 6            1:all-we
reach-monday   2:ll
all-well       3:reach-
               4:monday
```

`all-well` naya hai aur use 6 characters ki do lines chahiye. Phir `reach-monday` line 3 aur 4 bharta hai.

## Samasya samjho

- Telegrams ka order ulta hota hai, ek ke andar tukdon ka nahi.
- Number tape ki lines ginta hai, telegrams nahi.

> **Note:** number aur colon width ka hissa nahi hain.

## Hal tak pahuncho

### Example 1: width 3 ki tape par do chhote telegrams

Pehle `abcd` phir `xy` lo, width 3. `tac` deta hai `xy`, `abcd`. `fold -w 3` `xy` ko waise hi chhodta hai aur `abcd` ko `abc` aur `d` mein kaatta hai. `nl -ba -w1 -s:` likhta hai `1:xy`, `2:abc`, `3:d`.

**Kyun ye example?** telegrams ulte hue phir bhi `abc` aur `d` apne order mein rahe.

### Brute force

Aakhri se pehli tak har line ke liye `sed -n` chalao, aur har ek ko loop mein `${text:i:w}` se kaato. 2000 telegrams par 2000 processes shuru hote hain.

### Optimal

Teen steps ka ek hi sahi order hai. `tac` poore telegrams par kaam karta hai, isliye wo pehle. Phir `fold -w` har lambi line kaatta hai aur chhoti ya khaali line ko waise hi jaane deta hai. `nl` aakhir mein taaki wo tape ki lines gine; `-ba` khaali lines par bhi number lagata hai, `-w1` padding hataata hai aur `-s:` colon rakhta hai.

## Code likho

Input padho, `print_tape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: ulatne se pehle fold karna. Tab telegram ka doosra hissa pehle hisse ke upar print hota hai.

**Poore records ulto, phir fold karo, phir number lagao.**
