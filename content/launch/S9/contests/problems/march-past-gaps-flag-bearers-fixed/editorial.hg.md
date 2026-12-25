## Samasya

**Sabse kam time nikaalo jisme saare padosi gap kam se kam d ho jaayein, jab flag bearers hil nahi sakte.**

```text
Input         Output
4 5           8
10 11 12 30
0000
```

Sample 1 me students 1 aur 3 ke beech 10 metre chahiye aur 2 hain. Dono chalte hain, to har ek 4 metre chalta hai aur 2T = 8.

## Samasya samjho

- Students `i < j` aakhir me `(j - i)·d` ya usse zyada door hone chahiye.
- `b[i] = x[i] - i·d` se iska matlab: `i` ki aakhri value `j` ki aakhri value se badi na ho.
- Chalne wala `b - T` se `b + T` tak koi bhi value le sakta hai; flag bearer sirf `b`.

> **Note:** Pair tabhi maayne rakhta hai jab b[i] > b[j]. Do chalne wale giraavat milkar bharte hain, chalne wale aur flag bearer me poori giraavat chalne wale ki hai, aur do flag bearers me ye namumkin hai.

## Hal tak pahuncho

### Example 1: ek flag bearer wali bheed

d = 2, positions 4, 4, 4 aur beech wala student flag pakde hai. b values 4, 2, 0 hain. Students 1 aur 2 me giraavat 2 hai aur sirf student 1 hil sakta hai, to T kam se kam 2. Students 2 aur 3 bhi T kam se kam 2 dete hain. Students 1 aur 3 me giraavat 4 hai jo baant li jaati hai, phir 2. To 2T = 4.

**Kyun ye example?** Flag bearer badal deta hai ki sabse mushkil pair kaun sa hai: flag ke bina sirf dono sire wale students faisla karte.

### Brute force

Aadhe second ke step me time ek ke baad ek try karo, sabko jitna peeche ho sake rakho. Time karib 10^13 ho sakta hai, to ye khatam hi nahi hoga.

### Optimal

Har pair T ki ek nichli seema deta hai, aur ye seemayein kaafi hain: har student ko pehle walon ke hisaab se sabse chhoti aakhri value do, wo apni range me hi rehti hai. To jawab sabse bura pair hai. Ek scan karo, pehle ke chalne walon aur flag bearers ka sabse bada b rakhte hue.

## Code likho

Input padho, `twiceShortestTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:march-past-gaps-flag-bearers-f-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf padosi dekhna. Ek jagah khade 10 students me dono sire walon ko door tak chalna padta hai, jabki har gap chhota dikhta hai.

**Pehle i·d ghatao; fasle wali shart seedha non-decreasing order ban jaati hai.**
