## Samasya

**Har reach ke liye teesre miss se pehle clear hui heights gino.**

```text
Input                     Output
6 3                       1 6 0
150 170 180 175 160 155
165 185 140
```

Reach 165 par misses positions 2, 3 aur 4 par hain. Wo position 4 ke baad bahar hoti hai aur ek height clear ki.

## Samasya samjho

- Kisi position ki height tabhi miss hai jab wo reach se upar ho.
- Teesra miss position `p` par ho to usne `p` attempts kiye aur `p - 3` clear kiye.
- Teen se kam misses hon to wo `n` minus misses clear karti hai.

> **Note:** Isliye har reach ke liye bas teen sabse pehli upar wali positions chahiye.

## Hal tak pahuncho

### Example 1: door door ke misses

Heights `9 1 9 1 9 1` aur reach 5. Misses positions 1, 3 aur 5 par hain. Wo position 5 ke baad bahar hoti hai, to 5 - 3 = 2 heights clear ki. Aakhri height nahi ginti.

**Kyun ye example?** Misses lagataar nahi hain, aur baad wali aasaan height try hi nahi hoti.

### Brute force

Har athlete ke liye plan par chalo. Dono 100000 hon to ye 10 billion steps hain.

### Optimal

Kam reach wali wo sab miss karti hai jo zyada reach wali karti hai, aur kuch aur bhi. To athletes ko sabse badi reach se, aur heights ko sabse oonchi se sort karo. Athlete ka jawab dene se pehle uski reach se upar wali saari positions jodo. Teen sabse chhoti positions teen variables me rakho. Har height ek baar judti hai, to sorting ke baad kaam linear hai.

## Code likho

Input padho, `heightsCleared` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:high-jump-three-misses-and-out-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: lagataar teen misses ginna, ya us athlete ke ek do misses bhool jaana jo kabhi bahar nahi hoti.

**Jab thresholds ek hi taraf chalein, to items sirf judte hain, aur jawab ke liye jitna chahiye utna hi rakho.**
