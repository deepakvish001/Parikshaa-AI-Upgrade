## Idea

Jo player kood kar aage jaata hai use file nahi, uska ek tukda chahiye. HTTP me iske liye chhoti si bhasha hai: caller `Range` se maangta hai, aur server `206` aur `Content-Range` se batata hai ki wo asal me kaunsa tukda de raha hai. Kaam ye hai ki text ko **do numbers me badlo, dono gine hue**, aur ye kuch bhi bhejne se pehle karo.

## Ek-ek kadam

**1. Teen nateeje.** Ek function header aur size leta hai aur ek hissa, `"none"`, ya anjaan form ke liye `undefined` deta hai. Phir route ko bas jawab dena hai. Server `Range` ko hamesha ignore kar sakta hai, isliye ajeeb header koi error nahi: `200` ke saath poori recording uska sahi jawab hai.

**2. Header ko pehle text ki tarah padho.** `/^bytes=(\d*)-(\d*)$/` dono taraf ko khaali hone deta hai. `""` se compare karo, truthy test se nahi, warna byte `0` ko "kuch likha hi nahi" samajh liya jaata hai.

- Pehla number nahi: aakhir se peeche gino. `Math.min(count, size)` use 0 se neeche nahi jaane deta.
- Aakhri number nahi: aakhri byte `size - 1` hai.
- End ke paar ka aakhri number neeche laaya jaata hai. End ke paar ka **pehla** number 416 hai, aur `bytes */250` player ko batata hai ki recording asal me kitni lambi hai.

**3. Dono kinaare gino.** 0 se 99 tak 100 bytes hote hain, isliye length `to - from + 1` hai. `Content-Length` ek kam ho to player aakhri byte kho deta hai; ek zyada ho to wo us byte ka intezaar karta hai jo kabhi nahi aata.

**4. Tukda-tukda bhejo.** `pipeline(read(id, from, to), res)` tukda tabhi leta hai jab uske liye jagah ho, aur buyer page band kar de to padhna rok deta hai. Players ke saath ye har waqt hota hai.

**5. Do chupchaap cases.** `HEAD` ka jawab sirf size se ban jaata hai. Khaali recording ka aakhri byte hota hi nahi, `size - 1` `-1` hai, isliye use `read` call karne se pehle nipta do.

## Aam galtiyan

- **Na hone wali recording ke liye `if (!size)`.** Khaali recording ka size 0 hai, par wo hai.
- **Sab padhkar ek slice kaatna.** Jawab ekdum sahi dikhta hai. 300 MB ki audio book me har kood 300 MB padhti hai.
- **`Number(first) || 0`** aur aisi cheezein, jo "0" aur "nahi likha" ko mila deti hain.
- **Akele `req.range(size)` par bharosa.** Express me ye helper hai, aur shuruaat achhi hai. Par wo `bytes=20-10` ko "wahan kuch nahi" padhta hai, aur kai hisse bhi de sakta hai.

Kaam par `res.sendFile` aur S3 jaisi storage files ke liye ye sab khud karte hain. Khud tab likhte hain jab bytes kahin aur se aayein, jaise yahan: tukdon se, database se, ya encrypted file se.

## Poora solution

[[code-tabs]]
