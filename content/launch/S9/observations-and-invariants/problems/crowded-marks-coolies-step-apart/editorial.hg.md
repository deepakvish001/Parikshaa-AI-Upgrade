## Samasya

**Wo nishaan batao jin par tab coolie hai jab koi aur chal nahi sakta.**

```text
Input   Output
3       2
0 4     -2 2
3 1     4 6
4 3
```

4 ki bheed block `-2..2` deti hai jisme 0 khaali hai. Baaki do bheed ek block `2..6` deti hain. Ye chadhte hain, to saare 8 coolie ek block `-2..6` banate hain jisme nishaan 3 khaali hai.

## Samasya samjho

- Ek step coolies ki ginti aur unki positions ka sum waisa hi rakhta hai.
- Aakhir me har nishaan par zyada se zyada ek coolie hota hai.
- Run bhare nishaanon ka sabse lamba lagataar hissa hai.

> **Note:** Moves khud bahut zyada ho sakte hain, isliye seedha aakhri haalat par kudna padega.

## Hal tak pahuncho

### Example 1: ek bheed aur phir ek padosi

Position 0 par 3 ki bheed `-1, 0, 1` par rukti hai. Position 1 par 2 ki bheed jodo. Blocks chadhte hain, to milkar 5 coolie hain aur position sum 2 hai. Ab 2 - 10 = -8 se baayan sira -2 aur remainder 2 milta hai. Block `-2..3` hai aur nishaan 1 khaali hai.

**Kyun ye example?** Isme merge bhi dikhta hai aur ye bhi ki khaali nishaan kahan hota hai.

### Brute force

Jodon ko ek ek karke chalao. Ek bheed me lakhon coolie hon to moves lagbhag uske cube jitne hote hain, jo namumkin hai.

### Optimal

`k` coolies ka settled block `k` padosi nishaan bharta hai, ya `k + 1` nishaan jinme ek khaali ho. To uska sum `k * left + k(k-1)/2 + g` hai jahan `0 ≤ g < k`. Isse `left` floor division se aur `g` remainder se milta hai. Agar `g > 0` hai to block `left + k` par khatam hota hai aur khaali nishaan sire se `g` pehle hai. Bheed ko baayein se daayein lo. Jab tak naya block stack ke upar wale par chadhta hai, ginti aur sum jodo aur dobara nikalo. Sirf chhoone wale blocks alag rehte hain.

## Code likho

Input padho, `settleMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crowded-marks-coolies-step-apa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: C, C++ ya Java me negative numbers ko `/` se divide karna. Wo zero ki taraf round karta hai, jabki baayein sire ko floor chahiye.

**Jab moves bahut zyada hon, to dekho ki wo kya nahi badalte aur usi se aakhri haalat banao.**
