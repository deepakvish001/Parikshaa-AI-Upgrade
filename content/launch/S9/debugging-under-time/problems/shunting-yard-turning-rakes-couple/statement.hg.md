`k` tracks aur `n` wagons hain, number `1` se `n`. Shuru me wagon `i` track `at[i]` par khada hai. Har track par wagons **number ke badhte order me khade hain, sabse chhota aage**.

Phir `q` commands milte hain:

- `1 a b` : track `a` ke saare wagons ko track `b` ke aakhri wagon ke peeche jodo, unka order same rakhte hue. Track `a` khaali ho jaata hai. Yahan `a` aur `b` alag hain.
- `2 a` : track `a` ki poori line ko ghuma do. Aakhri wagon sabse aage aa jaata hai.
- `3 a` : track `a` ka sabse aage wala wagon chala jaata hai. Uska number batao, ya track khaali ho to `0`.

Command me koi bhi track khaali ho sakta hai. **Type 3 ke har command ka jawab order me do.**

Function `runYard(n, k, at, q, cmds)` likho (Python aur C me: `run_yard`) jo ye jawab lautaye. Har command `(type, a, b)` hai, aur types 2, 3 me `b = 0`.
