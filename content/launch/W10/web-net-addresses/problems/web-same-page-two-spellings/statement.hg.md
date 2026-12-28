Panchayat ke office ne saalon mein bahut saare web links save kiye hain. Alag alag logon ne type kiye, isliye ek hi address list mein aksar kai spellings mein hai. Clerk dekhna chahta hai ki kaunsi entries asal mein ek hi address hain.

Yahan address hai `http://` ya `https://`, phir host, phir shayad `:` aur port, phir shayad path jo `/` se shuru hota hai, phir shayad query jo `?` se shuru hoti hai, phir shayad fragment jo `#` se shuru hota hai. Fragment pehle `#` se shuru hota hai, query usse pehle ke hisse mein pehle `?` se. Scheme (`http`, `https`) aur host mein capital letters ho sakte hain.

Har address ke saath ye steps **isi kram mein** karo:

1. Scheme aur host ko small letters mein likho.
2. `:` aur port hata do agar port us scheme ka apna hai (`http` ka `80`, `https` ka `443`), ya `:` ke baad koi number nahi hai.
3. Fragment ko uske `#` ke saath hata do. Browser use server ko kabhi nahi bhejta.
4. Path aur query mein har `%XX` dekho, yaani `%` aur do hex digits, jo us code wala character hai. Wo `A-Z`, `a-z`, `0-9`, `-`, `.`, `_`, `~` mein se ho to character hi likho. Nahi to `%XX` rehne do aur uske hex digits capital mein likho. Ye ek hi baar karo; nateeje ko dobara mat padho.
5. Path khaali ho to use `/` banao.
6. Path saaf karo. Pehle `/` ke baad wo pieces ki row hai jinke beech `/` hai. Left se right, har piece `.` hatao, aur har piece `..` ko usse pehle ke sabse paas wale bache hue piece ke saath hatao, agar koi ho. Sabse aakhri piece `.` ya `..` tha to path `/` par khatam hota hai. Baaki sab rehta hai, khaali pieces bhi.

Do entries **ek hi address** hain agar ab unka text bilkul same hai. Isse zyada kuch nahi badalta: path aur query mein capital aur small letters alag hain, query ke andar ka kram maayne rakhta hai, `%2F` aur `/` alag hain, aur bina kuch ke akela `?` aur koi `?` na hona bhi alag hain.

**`samePages(addresses)` likho.** Ye ek array return karta hai jisme har entry ke liye ek number hai: same address wali **pehli** entry ki jagah, 1 se ginkar. Nayi entry ke liye ye uski apni jagah hai.

Function ke aas paas ka program lists padhta hai, ye numbers print karta hai aur alag addresses ginta hai. Node ka `URL` use karo to dhyan rahe: step 4 wo aapke liye nahi karta.
