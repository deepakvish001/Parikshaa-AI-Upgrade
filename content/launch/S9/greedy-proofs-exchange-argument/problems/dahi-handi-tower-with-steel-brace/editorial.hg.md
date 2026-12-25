## Samasya

**Sabse bade cheer wala ek tower banao, jisme sirf sabse neeche wale ki koi limit nahi.**

```text
Input    Output
4        15
2 3 5
3 6 6
4 1 4
10 0 1
```

Ladke 1 aur 2 apni limit me hain, aur ladka 3 brace leta hai.

## Samasya samjho

- Load upar ke sabka wazan hai, sirf agle ladke ka nahi.
- Zyada se zyada ek ladke ki limit nahi, aur wo sabse neeche hai.
- Ek ladke ka tower hamesha safe hai.

> **Note:** Limit wale ladke ke upar kabhi `s` se zyada nahi hota, to limit wale ladkon ka total wazan sabse bade `s + w` se zyada nahi.

## Hal tak pahuncho

### Example 1: kaun upar ho

A ka w 4, s 2 aur B ka w 1, s 6 lo. A ko B ke upar rakho to B par 4 hai, theek. B ko A ke upar rakho to A par 1, ye bhi theek. Upar wazan 1 ka teesra ladka ho to A upar, B neeche me B par 5 aata hai, aur B upar, A neeche me A par 2, ye bhi theek. A ka w + s 6 hai, jo chhota hai, to wo upar reh sakta hai.

**Kyun ye example?** Isse dikhta hai ki sirf s nahi, jod faisla karta hai.

### Brute force

Upar se har tower aazmao. Ye factorial hai.

### Optimal

Do padosi lo, X upar Y neeche. Agar `w_X + s_X > w_Y + s_Y` hai aur jodi safe hai, to swap karna bhi safe hai. To kisi best tower me brace wale ko chhodkar w + s neeche ki taraf badhta hai. Ladkon ko isi kram me lo aur neeche ki taraf banao. Sirf ab tak ka wazan maayne rakhta hai. Har wazan ka best cheer rakho, ek table me brace abhi nahi diya aur doosri me de diya. Ladka chhoda ja sakta hai, wazan uske `s` me fit ho to rakha ja sakta hai, ya brace le sakta hai, jo cheer jodta hai par aisa wazan nahi jo kisi ko uthana pade.

## Code likho

Input padho, `bestCheer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dahi-handi-tower-with-steel-br-run]]

Time complexity O(n · W), W is about 10^4 hai aur extra space O(W) hai.

Aam galti: pehle tower banakar bache ladke ko brace dena.

**Exchange argument kram deta hai, knapsack ladke chunta hai.**
