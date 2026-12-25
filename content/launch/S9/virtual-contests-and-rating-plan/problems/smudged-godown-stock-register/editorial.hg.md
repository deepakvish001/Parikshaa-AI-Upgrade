## Samasya

**Dhundhli ginti aise bharo ki register sahi rahe aur saari entries ka total sabse bada ho.**

```text
Input        Output
4            10
-1 2 -1 -1
```

Godown 0 se shuru hota hai aur har scan ginti ko 1 se badalta hai. Doosri entry 2 hai, to pehli 1 hai, aur aakhri do badhte hue 3 aur 4 ho sakti hain.

## Samasya samjho

- `seen[i]` kisi scan ke baad likhi ginti hai, ya `-1`.
- Shuruaat ki value 0 bhi ek pata value hai.
- Sum karib 5 billion tak ja sakta hai, isliye 64 bit chahiye.

> **Note:** Padhi hui entry apne se pehle wali entries ko utna hi rokti hai jitna baad wali ko.

## Hal tak pahuncho

### Example 1: der se aayi chhoti entry

3 scan lo jinki entries `-1 -1 1` hain. Left se ceilings 1, 2, 1 hain. Right se dekho to doosri jagah zyada se zyada 1 + 1 = 2, aur pehli zyada se zyada 3. To bharaav 1, 2, 1 hai aur sum 4.

**Kyun ye example?** Aakhri entry chadhai ko beech me rok deti hai, aur ye sirf right side ki jaankari se dikhta hai.

### Brute force

Har scan ke liye andar ya bahar try karo. Ye 2^n registers hain, 100000 scan ke liye naamumkin.

### Optimal

Do jagahon ki ginti unki doori se zyada alag nahi ho sakti. Isliye har jagah ki ek ceiling hai: saari pata values par value + doori ka minimum. Ek left sweep aur ek right sweep, jo har value ko padosi plus 1 tak neeche laate hain, ise nikaal dete hain. Ye ceilings har jagah ek saath sabse unchi mumkin values hain. Ye sahi register tabhi hain jab pata entries na badlein aur padosi theek 1 se alag hon.

## Code likho

Input padho, `totalStock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-godown-stock-register-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf left sweep karna, ya ye bhoolna ki do barabar padosi allowed nahi.

**Jab value har step me ek hi badal sakti hai, to dono siron se seema lagao.**
