## Samasya

**Meena ke sabse paas wala coach aur uski distance batao.**

```text
Input          Output
5 20 4 10 55   2 1
```

Ek block 24 lamba hai. Coach 2 34 se 54 tak hai, aur 55 par khadi Meena uske baad wale gap me hai. Coach 2 1 door hai aur coach 3 3 door.

## Samasya samjho

- Saari positions ek line par hain, aur har coach uska ek hissa hai, dono sire shaamil.
- `x` kisi coach par ho to distance `0` hai.
- Barabari me chhota coach number jeetta hai.

> **Note:** Ek arab tak coaches ho sakte hain, isliye ek ek karke dekhna mumkin nahi.

## Hal tak pahuncho

### Example 1: gap ke beech me barabari

10 lambai ke coaches lo, gap 4, shuruaat 0. Coach 1 10 par khatam hota hai aur coach 2 14 se shuru hota hai. Position 12 se dono 2 door hain, to jawab coach 1 hai.

**Kyun ye example?** Sirf aisi jagah par hi do coaches barabar hote hain, isliye barabari ka niyam yahin kaam aata hai.

### Brute force

Har coach dekho aur sabse paas wala rakho. Ye ek arab steps tak ho sakta hai.

### Optimal

Agar `x <= s` hai to jawab coach 1 hai. Warna `block = L + g` lo. Quotient `(x - s) // block` batata hai ki usse pehle kitne poore block hain. Wo `n - 1` ya zyada ho to sirf aakhri coach maayne rakhta hai. Warna remainder block ke andar ki jagah batata hai: `L` tak wo coach par hai. `L` ke aage gap hai, to `offset - L` aur `block - offset` compare karo, barabari me peeche wala coach rakho.

## Code likho

Input padho, `nearestCoach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-coach-from-platform-sp-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki train khatam bhi hoti hai, aur coach `n + 1` bata dena.

**Dohraate tukdon me divide se tukda nikaalo aur remainder se uske andar ki jagah.**
