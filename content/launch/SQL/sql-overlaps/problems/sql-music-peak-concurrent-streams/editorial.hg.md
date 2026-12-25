## Samasya

**Har plan aur din ke liye ek saath chal rahi streams ki sabse badi ginti aur woh pehli baar kab hui, batana hai.**

## Samasya samjho

Ginti sirf tab badalti hai jab koi stream shuru ya khatam hoti hai, isliye wahi pal dekhne layak hain.

> **Note:** Half-open intervals mein ek hi second par pehle ends lagao, phir starts.

Skips hat jaate hain, NULL plan `free` banta hai, aur midnight par band hui stream apni start date ke saath rehti hai.

## Hal tak pahuncho

**Kyun ye example?** Ek lambi stream sochiye jiske andar teen chhoti streams ek ke baad ek chalti hain. Woh teen se overlap karti hai, phir bhi ek saath sirf 2 hi chalti hain. Isliye har stream ke overlaps ginna galat hai.

Har stream ko do events banao: start par +1 aur end par -1. Time ke order mein events ka running sum hi chal rahi streams ki ginti hai. Pehle time, phir change se order karo taaki -1 pehle aaye. Phir har plan aur din ke liye sabse bada sum aur sabse pehla time wali row rakho.

## Code likho

`UNION ALL` use karo: ek hi second mein shuru hui do streams do events hain, aur `UNION` unhe ek kar deta. Dono events start date rakhte hain. Doosra tab har start par pehle se chal rahi streams ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 ke premium mein sum 1, 2, 3, 2, 1, 0, 1, 0 chalta hai. Peak 3 pehli baar 20:20 par dikhta hai.

**Time complexity:** kul `2N` events apne-apne group mein sort hote hain, yaani `O(N log N)`. Doosra tareeka jodiyan compare karta hai aur vyast group mein `O(N^2)` tak ja sakta hai.
