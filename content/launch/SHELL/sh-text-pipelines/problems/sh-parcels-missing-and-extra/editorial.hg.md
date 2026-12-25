## Samasya

**Kaunse booked parcel scan nahi hue, kaunse scanned book nahi the, aur kitne match karte hain?**

```text
Input   Output
3 3     MISSING 105
105     EXTRA 110
101     OK 2
103
103
110
101
```

101 aur 103 match karte hain, isliye `OK 2`; 105 sirf booked hai aur 110 sirf scanned.

## Samasya samjho

- Kisi bhi file mein repeat number ek hi baar gina jaata hai.
- Dono groups number order mein print hote hain, text order mein nahi.

> **Note:** dono files khaali hon tab bhi `OK k` print hota hai.

## Hal tak pahuncho

### Example 1: alag lambai wale numbers

Booked 8 aur 40 hain, scanned 40, 40 aur 300. Bina repeat ke text order mein files mein 40, 8 aur 300, 40 hain. `comm -23` deta hai 8, `comm -13` deta hai 300, aur `comm -12` deta hai 40, ek line. To output `MISSING 8`, `EXTRA 300`, `OK 1` hai.

**Kyun ye example?** text order mein 300, 40 se pehle aur 40, 8 se pehle aata hai, aur comm yahi order maanta hai.

### Brute force

Har number ke liye doosri file par `grep -qx` chalao. Dono taraf 5000 numbers hon to 10000 processes shuru hote hain.

### Optimal

`comm` do files ko saath saath padhta hai, isliye dono usi tarah sorted honi chahiye jaise wo compare karta hai, yaani text ki tarah. `sort -u` ye karta hai aur repeat hata deta hai. Har option columns chhupata hai: `-23` sirf pehli file wali lines chhodta hai, `-13` sirf doosri wali, `-12` common wali. Differences ko sahi order ke liye `sort -n` se guzaaro, phir `sed` word jodta hai.

## Code likho

Input padho, `check_parcels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((a + b) log(a + b)) hai aur extra space O(a + b) hai.

Aam galti: files ko `sort -n` se taiyaar karna. Tab comm ko wo bina order ki lagti hain aur match chhoot jaate hain.

**comm ko text order chahiye; numbers ko baad mein number order mein lao.**
