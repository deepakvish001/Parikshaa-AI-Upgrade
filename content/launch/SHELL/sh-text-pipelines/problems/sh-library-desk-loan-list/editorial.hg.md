## Samasya

**Har member ko uski kitaabon ke saath kaise list karein, bina kitaab walon ko mark karein, aur ek line mein unke naam likhein?**

```text
Input      Output
2 3        7 arjun -
12 meena   12 meena atlas
7 arjun    12 meena poems
12 poems   free: arjun
99 maps
12 atlas
```

Member 7 ki koi loan line nahi, isliye row `-` par khatam hoti hai aur `arjun` free hai. 99 ke loan ka koi member nahi, wo print nahi hota.

## Samasya samjho

- Unknown ids wale loans hata diye jaate hain.
- Rows pehle id ke number se, phir book se lagti hain.

> **Note:** koi row `-` par khatam na ho to `free: none` print hota hai.

## Hal tak pahuncho

### Example 1: alag lambai wali ids

Members `4 lata` aur `31 om` hain; loan sirf `31 kites` hai. Text order mein 31, 4 se pehle aata hai. `join -a 1 -e - -o 0,1.2,2.2` deta hai `31 om kites` aur `4 lata -`. Number se sort karne par 4 pehle aata hai. Free names, ek line mein ek, `paste -sd,` se guzar kar `free: lata` bante hain.

**Kyun ye example?** join ko jo order chahiye wo answer wala order nahi hai.

### Brute force

Har member ke liye loans file par `grep` chalao. 3000 members par 3000 processes aur 90 lakh lines padhi jaati hain.

### Optimal

`join` key par text order mein sorted do files padhta hai. `-a 1` bina loan wale members bhi print karta hai, `-o 0,1.2,2.2` teen columns tay karta hai aur `-e -` khaali column bharta hai. Doosra sort answer ka order deta hai. `awk` un rows ke naam chunta hai jo `-` par khatam hoti hain, aur `paste -sd,` unhe ek line mein jodta hai.

## Code likho

Input padho, `loan_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((m + k) log(m + k)) hai aur extra space O(m + k) hai.

Aam galti: input files ko `-n` se sort karna. Tab join ko ids uske order se bahar milti hain aur rows chupchaap chhoot jaati hain.

**join jaise compare karta hai waise sort karo, join karo, phir padhne wale ke order mein sort karo.**
