## Samasya

**File ki line variable mein rakhkar use bina bigade kaise print karte hain?**

```text
Input                  Output
Sunday mess timing     title: [Sunday mess timing]
Breakfast ends at 10   sign: [- The Warden]
- The Warden           title length: 18
                       lines: 3
```

Heading `Sunday mess timing` 18 characters ki hai, aakhri line signature hai, aur 3 lines hain.

## Samasya samjho

- `H` aur `S` character by character waise hi nikalne chahiye.
- Length mein newline nahi ginte.
- Ek line wale notice mein heading aur signature same hain.

> **Note:** `$( )` sirf ant ke newlines hatata hai; spaces rehte hain.

## Hal tak pahuncho

### Example 1: gap aur star wali heading

Heading `*  A` lo, do spaces ke saath. `title=$(head -n 1 notice.txt)` chaaron characters rakhta hai. `echo "$title"` sab dikhata hai. `echo $title` use `*` aur `A` mein todta, `*` ki jagah yahan ki files ke naam rakhta, aur ek space chhodta.

**Kyun ye example?** quotes ki ek jodi chhootne se gap aur star dono badal jaate hain.

### Brute force

File ko `IFS= read -r` wale loop se padho, pehli aur sabse nayi line yaad rakho, aur gino. Sahi hai par lamba; wahan `IFS=` bhoole to kinare ke spaces gayab.

### Optimal

`head -n 1` aur `tail -n 1` do lines chunte hain, aur `$( )` har ek ko variable mein rakhta hai. Unhe double quotes ke andar print karo. `${#title}` characters ki ginti hai. `wc -l < notice.txt` sirf lines ki ginti deta hai, kyunki `wc` ko file ka naam pata hi nahi.

## Code likho

Input padho, `frame_notice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: length `echo "$title" | wc -c` se naapna, jo `echo` wali newline bhi gin leta hai.

**Jo variable print karo, use quote karo.**
