Subah chhe baje control room har pahaadi post se raat ki baarish poochhta hai. Kuch lines band hoti hain, aur unhe theek karne wale engineer ko poori list chahiye, wajah ke saath.

Diye hue `posts.js` ka `ask(name)` ek post ko call karta hai: uska promise mm me baarish deta hai, ya line ke apne error ke saath reject hota hai. **`round.js` me `round(names)` likho**, ek async function:

- Wo **saare posts se ek saath** poochhta hai, aur tabhi khatam hota hai jab har ek ne jawab diya ho ya fail hua ho.
- **Sabne jawab diya:** wo readings return karta hai, `names` ke order me. Koi naam na ho to ye khaali list hai.
- **Ek ya zyada fail hue:** wo **ek** error throw karta hai:
  - uska `message` `2 of 4 posts did not answer` jaisa hai;
  - uska `errors` ek list hai jisme har fail hue post ka ek `Error` hai, `names` ke order me, fail hone ke order me nahi;
  - in me se har ek ka message `no answer from Kalgaon` hai, aur uska `cause` line ka apna error hai, wahi jo `ask` ne diya.

Koi failure `round` ki peeth peeche program ko khatam na kare.

`node main.js tuesday.json` ye print karta hai, exit code 2 ke saath:

```
round failed: 2 of 4 posts did not answer
- no answer from Kalgaon
  because: connect to 10.4.0.2 (ECONNREFUSED)
- no answer from Rohni Pass
  because: connect to 10.4.0.4 (EHOSTUNREACH)
```

File ke baad `--lines` ho to `main.js` ye bhi print karta hai ki kitni lines ek saath khuli thin.
