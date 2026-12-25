## Samasya

**Sabse chhota delay `x` nikaalo jis par paisa har test ko `d[i] + x` tak khatam karne ke liye kaafi ho.**

```text
Input     Output
3 8       2
5 4 1 2
7 5 3 6
8 4 2 3
```

Delay 2 par times 7, 9 aur 10 hain. Pehla test 6 rupaye me 1 minute ka ho jaata hai, to wo 1 par, doosra 6 par aur teesra 10 par khatam hota hai. Delay 1 par 9 rupaye lagte, jo 8 se zyada hain.

## Samasya samjho

- Saare tests minute 0 se maujood hain aur ek baar me ek chalta hai.
- Har kaate minute ka paisa lagta hai.
- Delay har test ke liye same hai.

> **Note:** Bada delay kabhi mushkil nahi badhata. Isliye jawab aadha karte hue dhoondha ja sakta hai.

## Hal tak pahuncho

### Example 1: saste minute pehle wale test me hain

Test ek: vaada 5, 5 minute, 1 rupaye par 2 tak ja sakta hai. Test do: vaada 6, 4 minute, 100 rupaye par 3 tak. Test do 9 par khatam hota hai, to test ek se 3 minute 3 rupaye me kaato.

**Kyun ye example?** Jo test late hai, use kaatna zaroori nahi.

### Brute force

x ko 0 se upar try karo aur har ek ko khatam time wali table se solve karo. Times iske liye bahut bade hain.

### Optimal

x ko 0 aur total normal time ke beech search karo. Ek x ke liye tests vaade wale minute ke order me chalao, jo deadlines ke liye best order hai. Dekhe gaye har test ko cost wale min-heap me rakho. Jab tak khatam time d + x ke paar ho, sabse saste se minute kaato. Wo minute aage ke saare tests ki bhi madad karte hain. Kaatne ko kuch na bache ya paisa khatam ho to ruk jao.

## Code likho

Input padho, `smallestDelay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lab-reports-smallest-common-de-run]]

Time complexity O(n log n log(total time)) hai aur extra space O(n) hai.

Aam galti: sirf late test ko kaatna, ya paisa theek poora lagne par ruk jaana.

**Vaade par binary search karo, aur saste minute tabhi khareedo jab majboori ho.**
