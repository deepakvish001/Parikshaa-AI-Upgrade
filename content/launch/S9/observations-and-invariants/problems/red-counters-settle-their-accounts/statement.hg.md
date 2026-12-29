Ek line me `n` counters hain. Counter `i` ke khaate me `balance[i]` rupaye hain. Negative number ka matlab hai ki counter **laal (in the red)** hai.

Jab tak koi counter laal hai, aisa koi **ek** counter chuna jaata hai. Maan lo uska balance `x` hai, jahan `x < 0`.

- Chune hue counter ka balance `-x` ho jaata hai.
- Uske har padosi (theek pehle wala aur theek baad wala counter, agar hai) me `x` jud jaata hai, yaani wo `-x` se ghat jaata hai.

Ye kaam hamesha rukta hai, aur na chunne ki ginti, na aakhri balances is par depend karte hain ki har baar kaunsa counter chuna gaya.

**Chunne ki ginti aur aakhri balances batao.**

Function `settle(balance)` likho jo `n + 1` numbers ki list lautaye: pehle chunne ki ginti, phir left se right har counter ka aakhri balance.
