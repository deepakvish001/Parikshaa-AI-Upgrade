`n` wagons ek line me khade hain, unke numbers `a[1], ..., a[n]` sab alag hain aur `1` se `n` tak hain. Sabko ek **siding** se guzarna hai jo ek taraf se band hai, isliye jo wagon aakhri me gaya wo pehle nikalta hai. Siding me ek waqt par **zyada se zyada `c` wagons** aa sakte hain.

Har step me do me se ek kaam kar sakte ho:

- line ke aage wale wagon ko siding me push karo, agar jagah ho;
- aakhri push hua wagon siding se nikaal kar rawana karo.

**Wagons ke nikalne ka sabse chhota possible order batao.** Do orders ko pehli alag jagah par compare karo; wahan chhote number wala order chhota hai.

Function `leavingOrder(c, a)` likho (Python aur C me: `leaving_order`) jo ye order de.
