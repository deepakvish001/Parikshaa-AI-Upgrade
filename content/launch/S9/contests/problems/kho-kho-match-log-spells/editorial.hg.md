## Samasya

**Log ko kam se kam K energy wale zyada se zyada spells me kaato aur tareeke gino.**

```text
Input     Output
4 3       2 2
5 1 4 2
```

5 ke baad, ya 5 1 ke baad kaatne se do mazboot spells bante hain. Teen spells kaam nahi karte, to jawab 2 2 hai.

## Samasya samjho

- Spell ki energy uske numbers ka XOR hai.
- Har spell ko K tak pahunchna hai, aakhri wale ko bhi.
- Pehle spells ki ginti sabse badi karo, phir sirf unhi cuts ko gino.

> **Note:** Turns j+1 se i ki energy P[i] xor P[j] hai, jahan P prefix XOR hai.

## Hal tak pahuncho

### Example 1: teen barabar turns

6 6 6 aur K = 6 lo. Prefix values 0, 6, 0, 6. Turn 1: shuru se ek spell, 1 tareeka. Turn 2: pehle do turns ki energy 0 hai, par doosra akela 6 hai, to 2 spells, 1 tareeka. Turn 3: 3 spells, 1 tareeka.

**Kyun ye example?** Isse dikhta hai ki poora prefix kamzor ho sakta hai aur phir bhi uska cut theek ho.

### Brute force

Cuts rakhne ke saare tareeke try karo. Wo 2 ki power n-1 hain.

### Optimal

count[i] aur ways[i] prefix i batate hain. Ye un saare j me sabse bada count[j] plus 1 leta hai jahan P[j] xor P[i] kam se kam K ho, aur un j ke ways jodta hai. Pehle ke P[j] ko 30 bits ke binary ped me rakho, har node me neeche ka sabse bada count aur uske ways. P[i] aur K ke saath neeche chalte hue, jab K ka bit 0 ho to XOR bit 1 wali poori branch achhi hai.

## Code likho

Input padho, `bestSpells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-match-log-spells-run]]

Time complexity O(30 · n) hai aur extra space O(30 · n) hai.

Aam galti: jaldi se jaldi kaatna. Jaldi cut se kamzor tail bach sakti hai, aur sirf ek tareeka milta hai.

**Trie node koi bhi jodne layak summary rakh sakta hai, yahan maximum aur uski ginti.**
