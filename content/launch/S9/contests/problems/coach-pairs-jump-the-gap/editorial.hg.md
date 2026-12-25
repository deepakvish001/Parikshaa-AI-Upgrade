## Samasya

**s ki wo windows gino jo t ban sakti hain.**

```text
Input           Output
0110110110110   4
1100
```

Sample 1 me `0110` padhne wali har window jode ke ek jump se `1100` ban jaati hai.

## Samasya samjho

- Moves window ke andar hi rehte hain.
- Move players aur khaali spots dono ki ginti same rakhta hai.
- Akela player kabhi khaali spot paar nahi karta.

> **Note:** Window ko khaali spots par kaato. Players ki runs milti hain, kuch khaali bhi ho sakti hain. Ek jump theek do players ek run se padosi run me le jaata hai.

## Hal tak pahuncho

### Example 1: do khaali spots wali row

Target 1010111 lo. Uski runs 1, 1 aur 3 ki hain, sab odd. Word 1110101 ki runs 3, 1, 1 hain, sab odd, to kaam banta hai: jode daayein-baayein koodte hain jab tak size mil na jaaye.

**Kyun ye example?** Isse dikhta hai ki sirf odd ya even matter karta hai, size nahi.

### Brute force

Har window ko alag reduce karo, ya saare moves search karo. 200000 spots aur 100000 ke target par ye arbon steps hain.

### Optimal

Do windows tab milti hain jab khaali spots barabar hon aur har run ki parity same ho. Total length se aakhri run tay ho jaati hai. To t ki andar wali runs ki parities ko s ki parities me KMP se dhoondho. Har match par window do limits ke beech shuru ho sakti hai, jo padosi khaali spots se bandhti hain, aur sirf har doosra start pehli parity ko sahi rakhta hai. Bina khaali spot wale target ko sirf players wali window chahiye.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-pairs-jump-the-gap-run]]

Time complexity O(|s| + |t|) hai aur extra space O(|s| + |t|) hai.

Aam galti: pehle khaali spot se pehle wali run ko bhool jaana.

**Pata karo move kya nahi badal sakta, phir sirf wahi compare karo.**
