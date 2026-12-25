Library ki desk shifts mein chalti hai. Har shift ka apna shelf aur actions ki list hai. Shift pehli badi problem par ruk jaani chahiye, aur **chahe wo kaise bhi khatam ho**, closing slip zaroor chhodni hai.

Function `apply` diya hua hai: `apply take CODE` ya `apply give CODE` shelf badalta hai. Lene ke liye copy na ho to status `3` se fail hota hai, aur code anjaan ho to status `4` se.

**Function `run_shift` likho.** Array `ops` ke actions order mein karo:

- `take CODE` aur `give CODE`: `apply` call karo. Fail ho to shift usi status ke saath turant khatam.
- `try CODE`: `apply take CODE` try karo. Fail ho to use missed gino aur aage badho.
- `close K`: shift status `K` ke saath turant khatam.

Shift khatam hone par `shift S: done=D missed=M last=C` print karo. `S` `$shift_no` hai, `D` un `take`, `give` aur `try` actions ki ginti hai jo chale, `M` fail hue `try` ki, aur `C` `D` mein gine gaye aakhri action ka code hai, ya `none`.

Function ke aas paas ka program har shift ko subshell mein chalata hai aur phir `exit=` ke saath uska status print karta hai.
