Ek shunting yard me `k` tracks aur `n` wagons hain, number `1` se `n` tak. Subah wagon `i` track `at[i]` par khada hai. Har track par wagons **number ke badhte kram me khade hain, sabse chhota aage**.

Phir yard ko `q` commands milte hain:

- `1 a b` : track `a` ke saare wagons ko track `b` ke aakhri wagon ke peeche jodo, unka kram same rakhte hue. Track `a` khali ho jaata hai. Yahan `a` aur `b` alag hain.
- `2 a` : track `a` ki poori line ko ghuma do. Aakhri wagon sabse aage aa jaata hai.
- `3 a` : track `a` ka sabse aage wala wagon yard se chala jaata hai. Uska number batao, ya track khali ho to `0`.

Command me koi bhi track khali ho sakta hai. **Type 3 ke har command ka jawab kram se do.**

Function `runYard(n, k, at, q, cmds)` likho (Python aur C me: `run_yard`) jo ye jawab lautaye. Har command `(type, a, b)` hai, aur types 2, 3 me `b = 0`.
