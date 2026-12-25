## Samasya

**Comma wali lines ko unki doosri field ke number se kaise order karte hain?**

```text
Input      Output
3          Scorecard
meera,45   asha,12
asha,12    kabir,30
kabir,30   meera,45
           3 batters
```

Runs 45, 12 aur 30 hain. Chhote se bade mein ye 12, 30, 45 hai, isliye `asha` pehle aur `meera` aakhir mein hai.

## Samasya samjho

- Har line mein do fields hain, comma se alag.
- Order doosri field se hai, number ki tarah; naam sirf tie todta hai.

> **Note:** `9` aur `100` ke liye text order aur number order alag hote hain.

## Hal tak pahuncho

### Example 1: teen chhote scores

`raj,7`, `om,15` aur `lata,7` lo. Numbers 7, 15 aur 7 hain. Dono saat pehle aate hain, aur alphabet mein `lata` pehle hai `raj` se. Uske baad `om,15`.

**Kyun ye example?** ismein tie bhi hai, aur aisa case bhi jahan text order 15 ko 7 se pehle rakh deta.

### Brute force

Saari lines array mein padh kar baar baar sabse chhoti chun sakte ho. Shell mein iske liye do loops chahiye aur hazaaron lines par ye bahut slow ho jaata hai.

### Optimal

`sort` ye kaam pehle se karta hai. `-t,` batata hai ki fields comma se alag hain. `-k2,2n` sirf field 2 se, uske shuru se ant tak, number ki tarah sort karta hai. `-k1,1` barabar runs ko naam se order karta hai. `export LC_ALL=C` se alphabet order har machine par ek jaisa rehta hai.

## Code likho

Input padho, `rank_batters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `n` ke bina `-k2` likhna, jisse digits letters ki tarah compare hote hain aur `100`, `9` se pehle aa jaata hai.

**Column ke numbers ke liye `sort` ko separator, field aur `n` do.**
