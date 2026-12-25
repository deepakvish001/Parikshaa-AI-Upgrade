## Samasya

**Orders ko halwais me aise baanto ki total waiting time sabse kam ho.**

```text
Input     Output
2 4       24
1 4
1 2 4 6
```

Chaar sabse saste daam per kilo 1, 2, 3 aur 4 hain, to total 6·1 + 4·2 + 2·3 + 1·4 = 24 hai.

## Samasya samjho

- `v` per kilo ke minute hain, to chhota number matlab tez halwai.
- Har customer minute 0 se apna order milne tak rukta hai.
- Koi halwai bina kaam ke bhi reh sakta hai.

> **Note:** Total karib 5·10^15 tak ja sakta hai, isliye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: speed 2 aur 3 wale do halwai

Pehle par jagahon ke daam per kilo 2, 4, 6 hain aur doosre par 3, 6, 9. 3, 2 aur 2 kilo ke orders ke liye teen sabse saste 2, 3 aur 4 hain. Total 3·2 + 2·3 + 2·4 = 20.

**Kyun ye example?** Dheeme halwai ko beech wala order milta hai, jabki akele order ke liye wo kabhi sabse tez chunaav nahi hai.

### Brute force

Baantne ke saare `m^n` tareeke aazmao, har halwai chhote order pehle banaye. Ye bas kuch hi orders tak chalta hai.

### Optimal

Waiting ko order ki taraf se gino. Agar halwai ek order aur uske baad k − 1 orders banata hai, to k customers uske `v·t` minute jhelte hain. Yaani har jagah, halwai ke aakhir se k-vi, ka per kilo daam `k·v` hai. Hume n sabse sasti jagahein chahiye jinhe orders se jodna hai. Exchange argument se sabse bada order sabse sasti jagah par jaata hai. Ek halwai ki jagahein kram se use hoti hain, to har halwai ka agla daam rakhne wala min heap kaafi hai.

## Code likho

Input padho, `leastWaiting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:halwai-counters-of-different-s-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har order usko dena jo use sabse jaldi khatam karega.

**Har job se uske peeche rukne walon ka hisaab lo, phir sawaal bas daam aur size ki jodi hai.**
