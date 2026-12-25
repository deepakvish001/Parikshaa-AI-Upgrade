## Samasya

**Report se ek number wali line range aur har draft block hatao, aur baaki print karo.**

```text
Input          Output
1 1            bed 3 stable
NIGHT REPORT   bed 4 asleep
bed 3 stable
BEGIN DRAFT
maybe fever
END DRAFT
bed 4 asleep
```

Line 1 range 1 se 1 mein hai. Lines 3, 4 aur 5 ek draft block banati hain. Bachi hui do lines order mein print hoti hain.

## Samasya samjho

- Dono ranges mein end wali lines shaamil hain.
- Numbers kuch hatane se pehle wali report ke hain.
- Marker tabhi ginta hai jab wo poori line ho.

> **Note:** Jo block kabhi khatam nahi hota wo baad ki har line nigal leta hai, aur `sed` ye khud hi karta hai.

## Hal tak pahuncho

### Example 1: Ek chhoti report

`2 2` aur lines `a`, `b`, `BEGIN DRAFT`, `c`, `END DRAFT`, `d` lo. Numeric range `b` ko hatati hai. Pattern range line 3 se shuru hoti hai aur lines 3, 4, 5 hatati hai. Print hota hai `a` aur `d`.

**Kyun ye example?** Isse dikhta hai ki dono ranges ek hi pass mein, ek doosre ko chhede bina chalti hain.

### Brute force

Lines par counter aur ek flag ke saath loop chalao jo bataye ki aap draft ke andar ho. Sahi hai, par flag badalne ka order dhyan se sambhalna padta hai.

### Optimal

`sed` ki address range do line numbers ya do patterns ho sakti hai, aur `d` usmein ki har line hata deta hai. Dono ranges ek hi `sed` ko `-e` se do. Har line ek baar padhi jaati hai, apna asli number rakhti hai, aur dono se test hoti hai. Patterns ko `^` aur `$` se anchor karo, aur numeric hisse mein double quotes lo taaki shell `a` aur `b` bhar de.

## Code likho

Input padho, `clean_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: Do `sed` commands ko pipe se jodna. Doosra wala bachi hui lines ko number deta hai, report ki lines ko nahi.

**Ek `sed`, do ranges, ek hi numbering.**
