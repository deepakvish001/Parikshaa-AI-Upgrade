For a warm-up drill, `n` athletes stand on `n` spots of the throwing field, one on each spot. The athlete on spot `i` at the start wears a jersey with the letter `s[i]`. Many athletes may wear the same letter.

At every whistle, all athletes move at the same time: the athlete standing on spot `i` runs to spot `p[i]`. No two spots send athletes to the same place.

Later the coach finds a photo of the drill. In it, spot `i` shows the letter `t[i]`.

**Find the smallest number of whistles `k ≥ 0` after which the field looks exactly like the photo, or `-1` if it never does.** Only the letters can be seen. The answer can be far bigger than 64 bits, and it must be printed exactly.

Write the function `earliestWhistle(n, p, s, t)` (in Python and C: `earliest_whistle`) that returns this number.
