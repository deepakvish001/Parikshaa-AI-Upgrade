## Samasya

**Har aisa pair (A, B) dhoondho jahan B woh saare parts bana sakta hai jo A banata hai.**

## Samasya samjho

- Sirf `'approved'` quotes ginte hain, dono taraf.
- 3 baar quote hua part bhi 1 hi part hai.
- Pair ka order matter karta hai: B ne A ko cover kiya, iska matlab yeh nahi ki A bhi B ko cover karta hai.
- Jis supplier ka koi approved part nahi, uski row nahi aati, chahe khaali list ko koi bhi cover kar de.

## Hal tak pahuncho

Pehle `quotes` ko ek saaf link list banao: har supplier aur part ki ek row. Yahi `can_make` hai.

Isko `part_code` par khud se join karo. Har output row ek aisa part hai jo A aur B dono banate hain. Pair ke hisaab se gino.

**B, A ko tabhi cover karta hai jab shared count A ke parts ki ginti ke barabar ho.**

Sample 1 mein Arka ke 2 parts hain aur Bharani ke saath 2 shared hain, to Bharani backup hai. Bharani ke 3 parts hain aur Arka ke saath sirf 2 shared hain, to ulta nahi chalta.

**Kyun ye example?** Yeh dikhata hai ki wahi 2 suppliers 1 row dete hain, 2 nahi.

> **Note:** Duplicates self join se pehle hatao. Repeat quotes ho to `COUNT(*)` parts nahi, quote ke pairs ginta hai.

## Code likho

Pehla tab shared parts ginta hai. Doosra ise double negative mein kehta hai: A ka koi part B mein missing nahi hai.

[[code-tabs]]

## Jaancho aur seekho

Barabar part list wale suppliers, B ke liye sirf expired part, aur same size par alag parts wali lists test karo.

> **Note:** Sirf 2 sizes compare karna kaafi nahi. Parts khud compare karne padte hain.

**Time complexity:** q quotes par `can_make` banane mein sort lagta hai, `O(q log q)`. Self join har shared part aur pair ki ek row banata hai, jo kisi popular part ke suppliers ke square tak badh sakta hai.

**Common mistakes:** `status` ko sirf ek taraf filter karna, aur har pair ko ek hi baar dikhana.
