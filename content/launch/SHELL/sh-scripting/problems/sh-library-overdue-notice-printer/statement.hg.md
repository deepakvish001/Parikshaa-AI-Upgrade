Ek town library har late kitaab ka notice print karti hai. Niyam: pehle `grace` din free hain, har agla din `rate` rupaye ka hai, aur ek fine `cap` rupaye se zyada kabhi nahi hota.

**Function `notice` likho.** Use `$1` mein notice number, `$2` mein reader, `$3` mein kitaab, `$4` mein late din aur `$5` mein note milta hai. Use variable `fine` set karna hai aur theek ye print karna hai:

```
== NOTICE 1 ==
Dear READER,
"BOOK" is DAYS day(s) late.
Fine: Rs FINE
Pay at the $DESK counter.
Note: NOTE
== END ==
```

Line `Pay at the $DESK counter.` tabhi print hoti hai jab fine `0` se zyada ho, aur `$DESK` **jaisa hai waisa** likha jaata hai, dollar sign ke saath. Khaali note `-` print hota hai. Variables `grace`, `rate` aur `cap` pehle se set hain.
