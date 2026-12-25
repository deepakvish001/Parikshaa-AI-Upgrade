## Samasya

**Winner-stays-on line ke wo saare taakat wale kram gino jo aadhe padhe ja sakne wale jeet board se milte hain.**

```text
Input            Output
6                96
1 0 -1 -1 0 -1
```

Winners ki positions 1 aur 3 hain, saath me 4 aur 6 me se koi bhi chunav. Positions 2 aur 5 factor 1 aur 4 deti hain, aur 4 aur 6 se 1 + 3 aur 1 + 5, to 4 guna 4 guna 6, yaani 96.

## Samasya samjho

- Saari taakatein alag hain, to har bout ka saaf winner hai.
- -1 wali position ki koi bhi ginti ho sakti hai.
- Poore kram gine jate hain, winners ke sets nahi.

> **Note:** Pahalwan bout tabhi jeetta hai jab wo apne pehle walon sabko hara de, to winners theek running maximums hain.

## Hal tak pahuncho

### Example 1: teen positions aur khaali board

3 positions aur kuch bhi padha na ja sake to position 1 hamesha maximum hai. Positions 2 aur 3 ya to maximum hain, ek tareeka, ya nahi, 1 aur 2 tareeke. Total 2 guna 3, yaani 6, saare kram.

**Kyun ye example?** Khaali board se n factorial aana chahiye, jo factors ko check karta hai.

### Brute force

Saare n factorial kram try karo aur har ek simulate karo. Lagbhag das pahalwanon ke baad ye namumkin hai.

### Optimal

p wala champion, agla champion q ho to, q - p bouts jeetta hai, position 1 par q - 2, aur baaki 0. Kram banate waqt har naye pahalwan ko pehle walon me rank do: champion ke paas ek option hai, baaki position i ke paas i - 1. To peeche se chalo. ways[p] wo weight hai jo p wale champion ke baad ka hai. Padhi ja sakne wali p ka ek target q hai, jo tabhi sahi hai jab beech me positive entry na ho, aur chhode gaye factors factorials ka ratio hain. Dhundhli p saare targets ka chalta sum leti hai. Har p ke baad sum ko p - 1 se guna karo aur ways[p] jodo; positive entry par sum ko ways[p] par reset karo.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:winner-stays-smudged-win-board-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jump ko aisi position ke upar se jaane dena jiski positive ginti hai.

**Permutations ko running maximums se gino, har position ka ek factor.**
