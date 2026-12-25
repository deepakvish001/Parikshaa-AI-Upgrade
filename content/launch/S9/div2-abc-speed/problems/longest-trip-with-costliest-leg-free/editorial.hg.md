## Samasya

**Legs ka sabse lamba lagatar hissa dhoondho jiske kiraye, sabse bade ko chhod kar, b se zyada na hon.**

```text
Input     Output
4 5       3
2 3 9 4
```

Kiraye 2, 3 aur 9 ka jod 14 hai, aur 9 free hone par wo 5 deti hai. Kiraya 4 wala leg jodne par payment 9 ho jaata hai, jo zyada hai.

## Samasya samjho

- Sirf ek leg free hai, chahe do barabar mehenge hon.
- Akela leg hamesha free hai.
- Yatra ke legs lagatar hone chahiye.

> **Note:** Yatra me ek aur leg aane par payment kabhi ghatta nahi.

## Hal tak pahuncho

### Example 1: bada kiraya jo bahar chala jaata hai

Kiraye 9, 2, 2, 2 aur b 4 lo. Pehle teen me 9 free hone par 4 lagte hain. Aakhri 2 jodne par 6, to 9 hata diya. Ab 2, 2, 2 me ek 2 free hai aur 4 lagte hain. Lambai 3 hi rehti hai.

**Kyun ye example?** 9 ke jaane ke baad kisi aur kiraye ko free wala banna padta hai.

### Brute force

Har start se yatra badhao aur sum aur maximum rakho. 100000 legs par ye 5 billion steps hain.

### Optimal

Legs badhne par payment sirf badhta hai, isliye right end aage jaaye to sahi left end kabhi peeche nahi aata. Window ka sum rakho. Positions ki ek queue rakho jisme kiraye aage se peeche ghatte hon: leg jodne se pehle peeche se chhote ya barabar kiraye nikalo. Aage wala maximum hai. Jab tak sum minus maximum b se upar hai, left leg hatao, aur wahi leg aage ho to queue se bhi nikalo. Har leg ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `longestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-trip-with-costliest-le-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: maximum ke liye ek variable rakhna, jo us leg ke jaane ke baad bhi bada rehta hai.

**Jis window ko apna maximum chahiye, use ghatte values ki queue chahiye.**
