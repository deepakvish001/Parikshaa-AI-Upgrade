## Samasya

**Un seats ko gino jinhe row by row aur column by column, dono kram me wahi roll number milta hai.**

```text
Input   Output
3       3
3 5     4
4 4     2
2 6
```

3 by 5 hall me niyam `i*4 = j*2` hai, yaani `j = 2*i`. Rows 0, 1 aur 2 se seats (0,0), (1,2) aur (2,4) milti hain, to ginti 3 hai.

## Samasya samjho

- `r` rows ki ginti hai aur `c` ek row me seats ki ginti.
- Dono photo me roll number 1 se `r*c` tak hain, sirf bharne ki disha badalti hai.
- Ek row ya ek column wala hall bilkul nahi badalta, to uska jawab `r*c` hai.

> **Note:** Sides 10^9 tak ho sakti hain, to hall me 10^18 tak seats hain. Unhe kabhi dekh nahi sakte; humein formula chahiye.

## Hal tak pahuncho

### Example 1: 4 rows aur 7 columns wala hall

`r = 4` aur `c = 7` lo. Niyam `i*6 = j*3` hai, to `j = 2*i`. Rows 0, 1, 2 aur 3 ke liye column 0, 2, 4 aur 6 hai, aur sab 7 se chhote hain. To 4 wrestlers rehte hain, jo `gcd(3, 6) + 1` hai.

**Kyun ye example?** Yahan `r-1`, `c-1` me se ek doosre ko divide karta hai, aur rehne wali seats ek tirchhi line banati hain jo aasani se dikhti hai.

### Brute force

Har seat par jao aur dono roll number milao. Ek hall me ye `r*c` steps hain, 10^18 tak, jo kabhi khatam nahi hote.

### Optimal

Rows aur columns ko 0 se number do. Pehli photo `(i, j)` par roll `i*c + j + 1` rakhti hai, doosri wahan `j*r + i + 1`. Dono barabar tab hain jab `i*(c-1) = j*(r-1)`. `g = gcd(r-1, c-1)` maano. Tab `i` ko `(r-1)/g` ka multiple hona chahiye, aur `i` 0 se `r-1` tak chalta hai, to `g+1` choices milti hain, har ek ke saath ek sahi `j`. Ek row ya ek column ho to har seat rehti hai.

## Code likho

Input padho, `sameSeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:same-seat-in-both-mess-photos-run]]

Time complexity O(t · log(min(r, c))) hai aur extra space O(1) hai.

Aam galti: sirf diagonal ginna, ya pehli seat ka `+1` bhool jaana.

**Likho ki ek seat ko dono kram me kya milta hai, aur poora grid ek equation ban jaata hai.**
