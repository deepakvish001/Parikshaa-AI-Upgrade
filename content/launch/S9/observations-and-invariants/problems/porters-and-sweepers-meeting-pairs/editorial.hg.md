## Samasya

**Workers ki wo jodiyan gino jo ek hi second par ek hi tile par khadi ho sakti hain.**

```text
Input   Output
3 4 4   6
P 1 1
P 2 2
S 3 3
S 1 1
```

Chaaron workers ek hi rang ki tiles se shuru karte hain. Dono porters mil sakte hain. Dono sweepers ki row parity aur column parity same hai, to wo bhi. Har porter har sweeper se milta hai, to 1 + 1 + 4 = 6 jodiyan.

## Samasya samjho

- Porter side wali tile par jaata hai, sweeper kone wali tile par.
- Koi ruk nahi sakta, isliye second ka number matter karta hai.
- Steps aur second tum chunte ho.

> **Note:** `R` aur `C` bas ye vaada karte hain ki har worker ke paas hamesha koi step hai. Ginti inse nahi badalti.

## Hal tak pahuncho

### Example 1: do porters aur do sweepers

Porters (1,1) aur (3,1) par lo, sweepers (1,2) aur (2,3) par. Dono porters ka sum even hai, to wo milte hain. Sweepers ka (row mod 2, column mod 2) (1,0) aur (0,1) hai, to wo kabhi nahi milte. Charon porter-sweeper jodiyan milti hain. Total 5.

**Kyun ye example?** Dono sweepers ka rang ek hai phir bhi wo kabhi nahi milte, yahi yahan ka jaal hai.

### Brute force

Har jodi ke liye wo saari positions khojo jahan dono saath pahunch sakte hain. Bade floor par ek jaanch hi bahut bhaari hai, aur jodiyan ek billion se zyada hain.

### Optimal

Porter row plus column ko 1 se badalta hai, to uska rang har second palatta hai. Do porters tabhi milte hain jab wo ek rang se shuru karein. Sweeper row ko 1 aur column ko 1 se badalta hai, to do sweepers tabhi milte hain jab row parity aur column parity dono same hon. Sweeper ka rang kabhi nahi badalta, porter ka palatta hai, to sahi parity wala der ka second chun lo: har mixed jodi milti hai. Workers padhte hue har group gino.

## Code likho

Input padho, `meetingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porters-and-sweepers-meeting-p-run]]

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: dono tarah ke workers ke liye ek hi chessboard rang lagana.

**Pehle pucho move kya kabhi nahi badal sakta, phir usi se group banao.**
