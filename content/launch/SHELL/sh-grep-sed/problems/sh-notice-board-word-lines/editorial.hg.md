## Samasya

**Kitni lines mein diya hua word poore word ki tarah aata hai?**

```text
Input                  Output
test                   2
maths test on monday
sports day on friday
science test moved
```

Pehli aur teesri notice mein `test` akela khada hai, doosri mein hai hi nahi, isliye jawab 2 hai.

## Samasya samjho

- Pehli input line word hai; driver use padhkar `$1` mein bhejta hai.
- Notices standard input mein bache rehte hain, to tumhari command unhe seedhe padhti hai.
- Hum lines ginte hain, occurrences nahi, aur capital letters ka farak padta hai.

> **Note:** `grep` wo lines print karta hai jo pattern se match karti hain. Do flags use bilkul wahi counter bana dete hain jo chahiye.

## Hal tak pahuncho

### Example 1: Fee wale notices

Word `fee` lo aur lines `fee due`, `coffee break`, `late-fee, fee waived` aur `fees list`. Line ek match karti hai. Line do mein `fee`, `coffee` ke andar hai, to nahi gina jaata. Line teen match karti hai, ek hi baar, chahe word do baar ho. Line chaar mein `fee` ke baad `s` hai. Jawab 2.

**Kyun ye example?** Isme teeno traps saath dikhte hain: lamba word, hyphen border ki tarah, aur ek line mein do hits.

### Brute force

Bash mein har line par loop chalakar `[[ ... ]]` se word dhoondh sakte ho aur dono taraf ke characters dekh sakte ho. Chalta hai, par lamba, galti wala aur hazaron lines par dheema hai.

### Optimal

`grep` ye dono baatein pehle se jaanta hai. `-w` match tabhi maanta hai jab aas paas ke characters letter, digit ya `_` na hon. `-c` matching lines ki ginti print karta hai, aur kuch na mile to `0`. To `grep -c -w -e "$1"` hi poora jawab hai. `-e` pattern ko safe rakhta hai chahe wo dash se shuru ho, aur quotes word ko ek argument rakhte hain.

## Code likho

Input padho, `count_notices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(1) hai.

Aam galti: `grep -o -w word | wc -l` likhne se har occurrence gini jaati hai, to do hits wali line do baar gini jaati hai. `-w` chhod do to `fee` ke liye `coffee` bhi gina jaata hai. `-i` lagane se `Fee` bhi gina jaata hai, jo allowed nahi.

**`-c` lines ginta hai, `-w` sirf poore word rakhta hai.**
