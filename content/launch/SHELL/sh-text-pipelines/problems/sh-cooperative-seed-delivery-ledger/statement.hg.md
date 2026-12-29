**Function `ledger` likho** jo members ke roster ko delivery log se milaye aur teen groups print kare.

`ledger roster log` ko do file names `$1` aur `$2` mein milte hain. **Roster** mein har member ki ek line `id name` hai. **Log** mein har bori ki delivery ki ek line `id kg` hai. Member kai baar de sakta hai ya kabhi nahi, aur log ke kuch ids roster par nahi hain.

Ek ke baad ek group print karo:

1. `GOT id name total` har us member ke liye jiski kam se kam ek delivery hai. Sabse bada total pehle; total barabar ho to chhota id number.
2. `NONE id name` har bina delivery wale member ke liye, id number ke order mein.
3. `GUEST id total` log ke har us id ke liye jo roster par nahi hai, har id **ek baar**, id number ke order mein.

Function ke aas paas ki script likhi hui hai. Wo do lists ko do files mein daalti hai aur `ledger` call karti hai.
