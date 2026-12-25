## Samasya

**Har learner ki streak ko freezes ke saath dobara chalao aur current streak, sabse lambi streak aur bache freezes batao.**

## Samasya samjho

Gap streak todega ya nahi yeh paas ke freezes par tikka hai, jo length par, jo pichhle gaps par.

> **Note:** Jab har row ke jawab ko pichhli row ka jawab chahiye, to seedhe window sums kaafi nahi. Recursive CTE se state saath le chalo.

## Hal tak pahuncho

7 studied days, ek chhoota din, phir 2 studied days lo. **Kyun ye example?** Din 7 par mila freeze chhoote din ko bacha leta hai, aur length 9 hai, 10 nahi.

Pehle sessions ko studied days banao: har din ke minute jodo, 10 ya zyada wale rakho. Har din ke liye note karo ki pichhle wale ke baad kitne din chhoote.

State hai `(streak, freezes)`. Agar `missed <= freezes`, to streak 1 badhti hai, freezes `missed` se ghatte hain, aur 7 ka multiple ek jodta hai, 2 ki seema ke saath. Warna nayi streak khali haath shuru hoti hai.

Aakhir mein, aakhri studied day ke baad sirf report date se pehle ke din hi chhoote ho sakte hain.

## Code likho

Recursion studied day `n` se `n + 1` par jaati hai, isliye hamesha rukti hai. Doosra tab calendar par ek ek date chalta hai, jo rules ke zyada kareeb hai par rows zyada banata hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Ishita 10 par hai aur koi freeze nahi bacha.

**Time complexity:** group aur number karne mein `O(N log N)`, phir har studied day ka ek indexed step.

**Aam galtiyan:** cap bhoolna, minute har session par jaanchna, break ke baad freezes rakhna, aur report date ko chhoota din ginna.
