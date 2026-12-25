## Samasya

**Har bhare room ko ek baar list karo, block aur number ke saath.**

Pehle sample me paanch residents teen rooms me rehte hain, isliye teen rows aati hain.

## Samasya samjho

Table me har resident ki ek row hai. Roommates wahi `block` aur `room_no` dohraate hain. Room ke liye dono values chahiye: sirf number to block se block dohraata hai.

> **Note:** `DISTINCT` pehle column par chalne wala function nahi hai. Woh tumhari select ki hui poori row par lagta hai.

## Hal tak pahuncho

`block` aur `room_no` select karo. Har roommate wahi jodi phir se deta hai. `DISTINCT` har jodi ki ek copy rakhta hai, aur do jodiyan tabhi barabar hain jab dono values match karein.

**Kyun ye example?** Block `A` ka room 101 aur block `B` ka room 101 lo. Answer me do rows hain. Sirf number dekhne wala tareeka ek hi deta.

## Code likho

`SELECT DISTINCT block, room_no` aur `FROM residents` likho. `name` select mat karo: warna har roommate alag row gina jaayega. Doosra tab dono columns par group karta hai, yeh tool tum baad me seekhoge.

[[code-tabs]]

## Jaancho aur seekho

Chaar residents wala ek room ek row deta hai. Do blocks me rooms 1 aur 2 hon to chaar rows. Khali hostel kuch nahi deta.

**Time complexity:** `residents` ka ek scan, aur dohraayi jodi pakadne ke liye ek temporary sorted index, `n` residents aur `k` rooms ke liye lagbhag `O(n log k)`. `(block, room_no)` par index ho to yeh bach jaata hai.

**Yaad rakho:** theek wahi columns select karo jo ek cheez ko pehchante hain, phir `DISTINCT` lagao.
