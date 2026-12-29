Ek shelf me `n` slots ek line me hain, jo string se dikhaye gaye hain: `.` khaali slot hai aur `#` band slot. Do workers baari-baari khelte hain. Ek baari me worker ek crate rakhta hai jo theek `k` **padosi khaali slots** dhakta hai; wo slots phir band ho jaate hain. Jo worker crate nahi rakh pata wo haar jaata hai. Dono apna best khelte hain.

**Wo sabse left slot batao jahan se pehla worker apna pehla crate shuru karke pakka jeet sake.** Slots `1` se number hote hain, aur crate ki shuruaat uska sabse left slot hai. Agar pehla worker pakka nahi jeet sakta, to jawab `-1` hai.

Function `firstCrate(shelf, k)` likho (Python aur C me: `first_crate`).
