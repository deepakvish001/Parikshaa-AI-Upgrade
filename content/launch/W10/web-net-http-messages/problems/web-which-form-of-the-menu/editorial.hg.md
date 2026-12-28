## Samasya

**Server ke har roop ko header se uska weight do aur sabse accha acceptable roop chuno.**

```text
Input                                Output
3                                    application/json
text/html;q=0.8, application/json    image/png
text/html application/json           406
text/*, text/html;q=0.3, */*;q=0.5
text/html image/png
image/*
text/html text/plain
```

Doosre case mein `text/html` teeno ranges se match hota hai, par uska apna range 0.3 kehta hai, isliye picture `*/*` ke 0.5 se jeetti hai.

## Samasya samjho

- Weight ek client ki pasand ka kram batata hai; sirf bada ya chhota hona maayne rakhta hai.
- Header ke ant mein `*/*;q=0.1` ka matlab: aur kuch na mile to jo bhi ho.
- Server ki list uski apni pasand ka kram hai; wo sirf barabar walon ke beech faisla karti hai.

> **Note:** Browser har request ke saath `Accept` header bhejta hai; network tab mein dekho aur page ko picture se milao. Rules RFC 9110 ke section 12.5.1 mein hain.

## Hal tak pahuncho

### Example 1: canteen jiske paas sirf sheet aur sound hai

Header hai `text/*;q=0.6, text/csv;q=0, */*;q=0.2`, server ke paas `text/csv` aur `audio/mpeg` hain. `text/csv` ke liye exact range 0 kehta hai, isliye wo bahar. `audio/mpeg` ko sirf `*/*` milta hai: 0.2. Wahi bheja jaata hai, chahe 0.2 chhoti pasand hai.

**Kyun ye example?** Yahan exact range ka number sabse chhota hai, phir bhi aakhri baat usi ki chalti hai.

### Brute force

Har roop ke liye saare ranges dekho. 200 guna 200 par ye sirf 40,000 steps hain, aur sahi hai agar weight se pehle sateek hona dekha jaaye.

### Optimal

Header ek baar padho: commas par kaato, har tukde ko `;` par kaato, spaces hatao, small letters karo, aur range aur weight map mein rakho. Roop ke liye uska exact naam, uska family aur `*/*` isi kram mein dekho aur jo pehli entry maujood ho wahin ruko. Sabse accha weight 0 se shuru karo aur use sirf bade weight se badlo.

## Code likho

Input padho, `chooseForm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L + f) hai aur extra space O(r) hai.

Aam galti: Mile hue weight ko sach ya jhooth ki tarah dekhna, jaise `a || b`. Number 0 ek jawab hai, gayab nahi; `??` dono mein farq karta hai.

**Pehle poochho ki roop ke liye kaun bol sakta hai, phir ye ki wo kya kehta hai.**
