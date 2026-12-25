## Samasya

Aise package pairs dhoondo jinke city **sets** barabar hain. Order aur repeat nahi ginte, aur do khaali routes bhi barabar hain.

## Samasya samjho

`A = B` ka matlab hai "A, B ke andar hai" **aur** "B, A ke andar hai". Sirf ek direction dekhoge to ek city wala package us lambe tour ka twin ban jaayega jo us city se guzarta hai.

## Hal tak pahuncho

"A, B ke andar hai" ek "for all" wali baat hai: A ki har city B me hai. SQL me ise likhte hain: **A ki aisi koi city nahi jo B ke paas na ho.** Iske liye `NOT EXISTS` ke andar `NOT EXISTS` lagta hai. Ise do baar likhte hain, har direction ke liye ek baar.

- Candidate pairs `packages` ko khud se `a.package_id < b.package_id` par join karke aate hain, to har pair ek baar aata hai.
- Stops se nahi, `packages` se shuru karne se khaali routes bache rehte hain. Do khaali routes me koi city missing nahi, to dono check pass.

**Kyun ye example?** Pehle sample me package 4, package 1 ke andar hai, lekin package 1 me Jaipur aur Jodhpur hain jo package 4 me nahi. Doosra check ise reject karta hai. Package 1 aur 2 me kisi taraf kuch missing nahi, to sirf wahi pair hai.

> **Note:** Stop rows ki ginti compare karna kaam nahi karta. Repeat wale route me cities se zyada rows hoti hain.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Khaali routes, repeats, ulte-seedhe stops aur ek route dusre ke andar, ye sab try karo.

**Time complexity:** P packages ho to lagbhag P²/2 pairs hote hain. `package_stops(package_id, city)` par index ho to har city check ek lookup hai. Index na ho to har check stops scan karta hai. Signature wala tareeka stops ko ek baar sort karke strings compare karta hai, to bade data ke liye achha hai.

**Barabar sets: kisi taraf kuch missing nahi.**
