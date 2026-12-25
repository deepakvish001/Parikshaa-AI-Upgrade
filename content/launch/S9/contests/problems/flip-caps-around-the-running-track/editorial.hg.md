## Samasya

**Ring par saath wali `k` topiyon ke rang badal kar sabse bada total dhundho.**

```text
Input            Output
6 3              17
-4 1 2 -3 5 -6
```

`n` = 6 aur `k` = 3 me groups athletes (1, 4), (2, 5) aur (3, 6) hain. Inki laal ginti ya to sab even hogi ya sab odd. Sab even se 17 aata hai, sab odd se 13.

## Samasya samjho

- Ek topi do baar badalna kuch nahi karta, to sirf laal topiyon ka set matter karta hai.
- Blocks ring me ghoom kar jaate hain.
- Hume zyada positive aur kam negative values chahiye.

> **Note:** Seetiyon ka kram bilkul matter nahi karta.

## Hal tak pahuncho

### Example 1: teen ka ring aur do ke blocks

3 athletes, `k` = 2 aur cards -5, 6, 7 lo. Har seeti do topiyan badalti hai, to laal topiyon ki ginti even rehti hai. Sirf -5 ko nahi palat sakte. Do cards, -5 aur 6, palto to 5 - 6 + 7 = 6 aata hai, jo bina seeti wale 8 se kharab hai. To jawab 8 hai.

**Kyun ye example?** Isme aisa ring dikhta hai jahan ek negative card akela kabhi nahi palatta.

### Brute force

Rangaiyon par search karke saari seetiyon ke set try karo. 2^n tak rangaiyan hain, 10^5 par namumkin.

### Optimal

`g = gcd(n, k)` lo aur athlete `i` ko `i mod g` se group karo. `k` ka block har group me `k / g` athletes leta hai, to `k / g` odd ho to saare groups ki parity saath badalti hai, aur even ho to kisi ki nahi. Bas yahi pabandi hai. To common parity even try karo, aur allowed ho to odd. Har group me saari values positive lo; parity galat ho to sabse chhoti absolute value do baar ghatao. Ye nuksaan jodo.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flip-caps-around-the-running-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `i mod k` se group karna, jo bhool jaata hai ki ring me blocks ghoom jaate hain.

**Pehle wo dhundho jo koi chaal badal nahi sakti, phir baaki me se best lo.**
