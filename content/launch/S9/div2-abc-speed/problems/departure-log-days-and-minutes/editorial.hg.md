## Samasya

**Log ke calendar days aur pehli se aakhri train tak ke minute gino.**

```text
Input   Output
5       2 495
22:50
23:40
00:15
06:00
07:05
```

Times 22:50 se 23:40 tak badhte hain, phir 00:15 par gir jaate hain, yaani wahan midnight beeta. Uske baad phir badhte hain. Isse 2 din aur kul 495 minute milte hain.

## Samasya samjho

- Har time apne pehle wale ke baad hai, zyada se zyada 24 ghante baad.
- Barabar time ka matlab theek ek din baad.
- Pehla din, din 1 gina jaata hai.

> **Note:** Days ki ginti minutes ko 1440 se divide karke nahi milti: do minute door do trains bhi do alag dinon me ho sakti hain.

## Hal tak pahuncho

### Example 1: barabar time aur ek wrap

08:00, 08:00, 07:00 lo. Doosri train 1440 minute baad hai, din 2 par. Teesri uske 23 ghante baad hai, din 3 par. Jawab 3 din aur 2820 minute hai.

**Kyun ye example?** Isme dono khaas case hain, barabar time aur chhota time.

### Brute force

Clock ko minute minute aage badhao jab tak agla time na dikhe. 100000 trains par ye 144 million steps tak ho sakta hai, Python me bahut slow.

### Optimal

Har time ko midnight se minutes me badlo. Use pichhle se compare karo. Bada ho to din wahi hai aur fark `now - before` hai. Bada na ho to midnight theek ek baar beeta hai, to fark `now - before + 1440` hai aur din 1 badhta hai. Saare fark jod do.

## Code likho

Input padho, `logSpan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:departure-log-days-and-minutes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: barabar time ko zero minute maanna, ya sirf pehla aur aakhri time compare karna.

**Jab sirf clock likha ho, to har girta ya barabar step ek midnight hai.**
