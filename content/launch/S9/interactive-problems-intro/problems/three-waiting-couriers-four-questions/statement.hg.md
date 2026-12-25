Ek godown corridor me doors `1` se `n` tak seedhi line me hain. **Teen couriers teen alag doors par khade hain.** Kaunse, ye tumhe nahi pata.

`nearest(x)` door `x` se sabse paas wale courier tak ki doori batata hai, yaani teeno me `|x - door|` ki sabse chhoti value.

**Teeno doors batao.** `nearest` ko zyada se zyada `4` baar call kar sakte ho; paanchvi call, ya `1..n` se bahar ka door, `Too many questions` print karta hai aur program ruk jaata hai.

Function `findCouriers(n)` likho (Python aur C me: `find_couriers`) jo teeno doors badhte kram me lautaye.
