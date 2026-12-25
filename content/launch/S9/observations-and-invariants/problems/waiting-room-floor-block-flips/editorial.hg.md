## Samasya

**Har ek-tile wale badlav ke baad batao ki 2 × 2 flips floor ko safed kar sakte hain ya nahi.**

```text
Input   Output
3 4 4   NNNY
1 1
2 2
1 2
2 1
```

Pehle teen floors me kisi row ya column me kaale tiles odd hain. Chauthe me ek kaala 2 × 2 square hai, jo ek flip se saaf hota hai.

## Samasya samjho

- Badlav ek tile palatta hai, machine chaar.
- Badlav floor par rehte hain; machine sirf soch me chalti hai.
- Floor bahut bada ho sakta hai, to saare tiles store nahi kar sakte.

> **Note:** Ek row ya ek column wale floor ke liye alag code nahi chahiye: neeche wala niyam use bhi sambhal leta hai.

## Hal tak pahuncho

### Example 1: chaar kono wala rectangle

(1,1), (1,3), (3,3) aur (3,1) palto. Aakhri badlav ke baad rows 1 aur 3 me 2 kaale tiles hain, aur columns 1 aur 3 me bhi. To jawab Y hai, jabki koi do kaale tiles chhoote nahi. Chaar squares ise saaf karte hain.

**Kyun ye example?** Isse dikhta hai ki door-door ke kaale tiles bhi saaf ho sakte hain.

### Brute force

Har square ko 4 tiles ka set maano aur XOR equations elimination se solve karo. Har square ke liye bits ki ek row chahiye, aur squares 10^10 hain.

### Optimal

Ek flip jis row ya column ko chhuta hai usme theek 2 tiles badalta hai, to har line ki parity wahi rehti hai. Saaf floor me saari lines even hain, to ye zaroori hai. Ye kaafi bhi hai: row dar row, baayein se daayein chalo, aur jis square ka upar-baayan tile kaala ho use flip karo. Parity even hone se aakhri row aur column apne aap safed ho jaate hain. Har row aur column ka ek bit rakho aur odd bits gino.

## Code likho

Input padho, `cleanableAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waiting-room-floor-block-flips-run]]

Time complexity O(h + w + q) hai aur extra space O(h + w + q) hai.

Aam galti: sirf kaale tiles ki ginti dekhna.

**Dhoondho har move har line me kya bachata hai, phir jaancho ki wo kaafi bhi hai.**
