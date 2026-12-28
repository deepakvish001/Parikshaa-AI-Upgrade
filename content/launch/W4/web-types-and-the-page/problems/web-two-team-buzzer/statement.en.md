At the college quiz two teams share one keyboard, and the host decides when a key counts. **Put `listen` in `buzzer.ts` right.** The other files are fixed; `board.ts` has the three functions you need.

- **Start** opens the buzzers: `say("Buzzers open")`.
- While they are open, the first key of a team wins. Kaveri has `a` and `s`, Narmada has `k` and `l`. That team gets **one** point, the line says `Kaveri was first`, and the buzzers are closed until the next Start.
- **Stop** closes the buzzers: `say("Buzzers closed")`. It says so after a win too.
- While the buzzers are closed, a team's key changes nothing: no point and not the line.
- A key that belongs to no team does nothing. The buzzers stay open.
- `A` counts like `a`: someone may have left Caps Lock on.
- Start may be pressed again while the buzzers are open. The next press still gives one point only.

The points stay from round to round.

**The types must agree.** Submit does not pass while there is a type error. Do not silence it: no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** Start, then `l`, then `a`: the line says `Narmada was first`, Narmada has `1` and Kaveri has `0`.
