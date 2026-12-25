## Samasya

**Teen padosi coaches ke rotation se banne wala sabse chhota order batao.**

```text
Input         Output
4             10 20 30 40
30 10 20 40
```

Pehle teen coaches ghumao to 30 10 20 40 se 10 20 30 40 banta hai, jo sorted hai, to isse chhota kuch nahi.

## Samasya samjho

- Ek move `x y z` ko `y z x` banata hai; do baar karne par `z x y`.
- Numbers repeat ho sakte hain.
- 3 se kam coaches ho to kuch nahi hilta.

> **Note:** Jawab hamesha sorted train hai, ya sorted train jisme aakhri do numbers badle hue hain.

## Hal tak pahuncho

### Example 1: chhe coaches wali do trains

2 1 3 5 4 9 lo. Ye sorted se do swaps door hai, to even hai aur 1 2 3 4 5 9 mil sakta hai. Ab 2 1 3 4 5 9 lo. Ye ek swap door hai, to odd hai, aur best 1 2 3 4 9 5 hai.

**Kyun ye example?** Dono trains milti-julti hain, par ek sort ho sakti hai aur doosri nahi.

### Brute force

Moves se banne wale har order ko khojo. 10 coaches me hi lakhon order ban jaate hain.

### Optimal

Ek rotation do padosi swaps ke barabar hai, isliye sorted se swaps ki ginti even hai ya odd, ye kabhi nahi badalta. Rotations se sabse chhota number aage laa sakte ho, phir agla, aur aise tab tak jab do coaches bachein. To exactly same parity wale order milte hain. Koi number repeat ho to un do barabar coaches ko swap karne se kuch nahi dikhta, to parity ki bandish nahi rehti. Parity `n` minus cycles ki ginti se nikaalo.

## Code likho

Input padho, `smallestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shunting-three-coach-rotation-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: repeat numbers bhool jaana aur unke liye bhi badla hua order print karna.

**Jo move hamesha even hai wo saare orders ko do hisson me baant deta hai, jab tak barabar cheezein unhe jod na dein.**
