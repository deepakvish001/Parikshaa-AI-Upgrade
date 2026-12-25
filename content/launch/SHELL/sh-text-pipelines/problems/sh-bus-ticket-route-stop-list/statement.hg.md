Bus conductor ki machine har ticket ki ek line save karti hai: ticket number, route number aur chadhne ka stop, jaise `T17,42,market`. Depot jaanna chahta hai ki kis route ke kis stop se log chadhe.

**Function `used_stops` poora karo.** Ye standard input se ticket lines padhta hai aur har alag `route,stop` pair **ek baar** print karta hai. Pairs ko route number se chhote se bade order mein rakho, aur same route ke pairs ko stop name se, alphabetically.

Same stop name kai routes par ho sakta hai: `7,market` aur `42,market` alag pairs hain. Route `7`, route `42` se pehle aata hai.

Function ke aas paas ka script likha hua hai. Wo tickets ki ginti padhta hai, tumhara function call karta hai, uska output rakhta hai, dikhata hai, aur phir pairs ki ginti print karta hai.
