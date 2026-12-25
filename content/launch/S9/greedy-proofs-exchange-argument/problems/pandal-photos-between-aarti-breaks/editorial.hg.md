## Samasya

**Breaks ke bahar sabse kam photo seconds batao jisse har act me unme se ek ho.**

```text
Input   Output
3 1     2
1 6
5 9
6 10
5 6
```

Pehla act 6 par khatam hota hai, jo break ke andar hai, to uski photo second 4 par jaati hai. Agla act 5 se shuru hota hai, to use second 9 par nayi photo chahiye, aur teesra act bhi tab stage par hai.

## Samasya samjho

- Act aur break dono ke end wale seconds shamil hain.
- Photo ek poora second hai jo kisi break me nahi.
- `-1` ka matlab hai ki kisi act ke paas ek bhi khaali second nahi.

> **Note:** Breaks overlap ya jud sakte hain, isliye unhe jode bina ek baar peeche hatna kaafi nahi.

## Hal tak pahuncho

### Example 1: pehle act ke end par ek break

Acts 2 se 8 aur 7 se 12, break 8 se 9. Pehla act 8 par khatam hota hai, jo band hai, to second 7 lo. Wo second doosre act ke andar bhi hai. Ek photo kaafi hai.

**Kyun ye example?** Isse dikhta hai ki break se bahar nikalne ke liye photo pehle le jaane par bhi wo baad wale acts ke kaam aa sakti hai.

### Brute force

Khaali seconds ke saare sets try karo, chhote pehle. Time billion tak ho to ye kabhi khatam nahi hoga.

### Optimal

Acts ko end ke hisaab se sort karo. Pehle act ke andar koi photo chahiye hi. Koi bhi sahi jawab lo aur is act wali uski photo dekho. Us photo ko act ke aakhri khaali second par le jao. Baaki har act usi time ya baad me khatam hota hai, to jis act me purana second tha usme naya bhi hai. Kuch nahi khota, isliye ye choice safe hai. Phir jo acts us photo se pehle shuru hote hain unhe chhodo aur dohrao. Breaks pehle jodo. Act ka end jude hue break me ho, to aakhri khaali second break se ek pehle hai. Binary search wo break dhoondh deta hai.

## Code likho

Input padho, `fewestPhotos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pandal-photos-between-aarti-br-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: kai overlap wale breaks me se sirf ek se peeche hatna.

**Intervals ko points se chhoona ho, to har point utna late rakho jitna pehle khatam hone wala interval allow kare.**
