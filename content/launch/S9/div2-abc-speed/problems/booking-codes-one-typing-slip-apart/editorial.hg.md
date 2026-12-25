## Samasya

**Wo code pairs gino jo ek badle character ya ek padosi swap se ek doosre me badal sakte hain.**

```text
Input   Output
3 3     2
AB1
AB7
BA1
```

AB1 aur AB7 sirf aakhir me alag hain. AB1 aur BA1 me pehle do characters swap hain. Teesre pair ko ek se zyada slip chahiye, to ginti 2 hai.

## Samasya samjho

- Badlaav me baaki saare characters same rehte hain.
- Swap do padosi positions ko ek saath badalta hai, aur wo alag hone chahiye.
- Badlaav ek hi position badalta hai, to koi pair dono tarah se nahi ginta.

> **Note:** Pairs list ki jagahon se ginte hain, to repeats matter karte hain.

## Hal tak pahuncho

### Example 1: repeat hue codes

AA, AB, AA lo. AB aaya to position 1 chhupane par A* bana, jo ek baar dikha tha, to ek pair. Doosra AA aaya to A* do baar dikh chuka hai, par unme ek barabar code AA hai, to sirf ek aur pair. Total 2.

**Kyun ye example?** Barabar codes har chhupe roop me same dikhte hain aur unhe ghatana padta hai.

### Brute force

Har pair ko character dar character compare karo. 90000 codes par ye karib 4 billion pairs hain.

### Optimal

List par ek baar chalo. Rakho ki har poora code kitni baar dikha, aur har ek position chhupa code kitni baar. Naye code ke liye har position par uske chhupe roop ka count jodo, barabar codes ka count ghata kar. Phir har do alag padosiyon ke liye swapped code banao aur uska count jodo. Jawab 64 bit me rakho.

## Code likho

Input padho, `slipPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:booking-codes-one-typing-slip-run]]

Time complexity O(n · k^2) hai aur extra space O(n · k) hai.

Aam galti: barabar codes ghatana bhoolna, har position par ek baar.

**Jo hissa alag ho sakta hai use chhupao, baaki gino, aur exact copies hatao.**
