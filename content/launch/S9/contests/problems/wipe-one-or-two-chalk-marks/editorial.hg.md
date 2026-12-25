## Samasya

**Wo pehli moves gino jinke baad pehla player jeetta hai.**

```text
Input   Output
3       1
3 1 4
```

Mats par 2, 1 aur 1 marks hain. Pehle mat ke dono marks mitane par do barabar mats bachte hain, jo jitaane wali position hai. Baaki har move haarti hai.

## Samasya samjho

- Mat par sirf marks ki ginti matter karti hai, number nahi.
- Game alag-alag games ka jod hai, har mat ek game.
- p marks wale mat par ek mark p tareekon se aur do marks p(p-1)/2 tareekon se chune ja sakte hain.

> **Note:** Jitaane wali pehli move wo hai jiske baad chalne wala player haar jaata hai.

## Hal tak pahuncho

### Example 1: values nikalo

2 aur 0 marks wale mats lo. Values 2 aur 0 hain, to X = 2. Pehle mat ki value 0 karni hai: dono marks mitao, 1 tareeka. Ek mark mitane par value 1 aati hai, jo kaam ki nahi.

**Kyun ye example?** Isse dikhta hai ki chahiye gayi value hi tay karti hai ki kitne marks mitane hain.

### Brute force

Poora game tree khojo aur har pehli move jaancho. 29 marks tak ke 100000 mats par ye namumkin hai.

### Optimal

p marks wala mat p-1 ya p-2 marks par ja sakta hai. Table bharne par Grundy values 0, 1, 2, 0, 1, 2, ... milti hain, to value p mod 3 hai. Sabka xor X lo. X 0 hai to jawab 0. Warna value g wale mat ko g xor X par jaana hai. Ek mark se tab jab (p-1) mod 3 mile, p moves; do marks se tab jab (p-2) mod 3 mile, p(p-1)/2 moves.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wipe-one-or-two-chalk-marks-run]]

Time complexity O(n · 30) hai aur extra space O(n) hai.

Aam galti: marks ki ginti ko hi Grundy value maan lena, jaise kitne bhi marks mita sakte hon.

**Ek hisse ki Grundy values haath se nikalo, period dhoondo, phir xor karo.**
