Ek bahut lambe platform par har poore number wali position par ek nishaan hai, negative par bhi. `n` bheed hain. Bheed `i` me `c[i]` coolie hain, sab position `x[i]` wale nishaan par khade.

Jab tak kisi nishaan par **do ya zyada** coolie hain, aisa ek nishaan chuna jaata hai aur uske do coolie chalte hain: **ek ek nishaan left aur doosra ek nishaan right**.

Ye hamesha rukta hai, aur aakhri jagahein steps ke order par depend nahi karti.

**Wo nishaan batao jin par aakhir me coolie khada hai.** Unhe runs ke roop me do: run `l r` ka matlab hai ki `l` se `r` tak har nishaan par coolie hai, aur nishaan `l - 1` aur `r + 1` khaali hain.

Function `settleMarks(x, c)` likho (Python aur C me: `settle_marks`) jo runs ko left se right ek seedhi list `l1, r1, l2, r2, ...` me lautaye.
