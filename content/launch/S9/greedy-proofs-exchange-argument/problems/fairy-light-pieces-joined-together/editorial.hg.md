## Samasya

**Saare tukdon ko ek jhaalar me aise jodo ki aakhri jod sabse jaldi khatam ho.**

```text
Input      Output
4 3 5      25
1 2 4 20
```

Minute 1 aur 2 wale tukde pehle judte hain aur 7 par taiyaar hote hain. Wo tukda 4 aur 20 walon ke saath judta hai, aur jod 25 par khatam hota hai.

## Samasya samjho

- Jod tabhi shuru hota hai jab uske saare tukde taiyaar hon.
- 2 tukde hon ya `k`, jod me `d` minute hi lagte hain.
- Alag jod ek saath chal sakte hain.

> **Note:** Volunteers kabhi kam nahi padte; sirf group banane ka kram maayne rakhta hai.

## Hal tak pahuncho

### Example 1: aakhir me chhota jod barbaadi hai

k = 3, d = 10, tukde 1, 2, 3, 4 par. Poore jod pehle: 13, phir ek jodi 23 par khatam. Jodi pehle: 12, phir poora jod 22 par khatam.

**Kyun ye example?** Dono plan do jod lagate hain, farak sirf chhote jod ki jagah ka hai.

### Brute force

Har mumkin pehla group try karo aur dohrao. Tareekon ki ginti 2 ki kisi bhi power se tez badhti hai.

### Optimal

Jodon ko ek tree samjho: jo tukda h jodon se guzarta hai wo apne minute + h · d se pehle khatam nahi ho sakta. Jaldi wale tukde gehre aur der wale upar hone chahiye, isliye sabse pehle wale pehle group karo; gehre jaldi wale ko upar ke der wale se badalna kabhi madad nahi karta. Poora tree koi jagah barbaad nahi karta. Khaali jagah ho to sabse neeche ho, yaani sabse pehla jod kam tukde le. k tukdon ka har jod ginti k − 1 ghatata hai, to pehla jod (n − 1) mod (k − 1) + 1 tukde leta hai, ya wo 1 ho to k. Min-heap har baar sabse pehle wale deta hai.

## Code likho

Input padho, `earliestMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fairy-light-pieces-joined-toge-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: jab tak ho sake k lena aur chhota jod aakhir ke liye chhodna.

**Ek baar me k tak jodna ho, to ek chhota jod sabse pehle karo.**
