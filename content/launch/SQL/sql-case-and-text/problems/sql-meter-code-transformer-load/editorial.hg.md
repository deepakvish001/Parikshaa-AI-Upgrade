## Samasya

Har transformer ke meters aur units jodne hain, jabki town aur transformer sirf `meter_code` ke hisson ke roop me milte hain.

## Samasya samjho

Code me do dash hain: `town-transformer-serial`. Lengths badalti rehti hain, isliye fix positions par kaat nahi sakte. Har dash ko **dhoondhna** padega. Transformer ki pehchaan (town, transformer) ka pair hai, kyunki `T1` label kai towns me aata hai. Jo meter padha nahi gaya uska `units` NULL hai: woh meter ginti me aata hai par kuch jodta nahi.

## Hal tak pahuncho

1. `'GOA-T1-7'` aur `'NASHIK-T104-2210'`. **Kyun ye example?** Dash bilkul alag positions par hain, isliye fix `substr(meter_code, 1, 4)` galat hai.
2. PUNE ka `T07` aur AGRA ka `T07`. **Kyun ye example?** Sirf label par group karoge to do asli transformers mil jayenge.
3. Aisa transformer jiske saare meters unread hain. **Kyun ye example?** Wahan `SUM` NULL deta hai, par hume `0` dikhana hai.

`instr(text, '-')` pehle dash ki position deta hai. Usse pehle ka sab town hai. Baaki hissa `rest` mein rakho aur wahi trick dobara lagao: `rest` mein dash se pehle ka text transformer hai.

> **Note:** `instr` sirf pehla match dhoondhta hai. Doosre dash tak pahunchne ke liye pehle string kaato, phir chhote tukde mein dhoondho.

## Code likho

Pehla CTE town alag karta hai, doosra transformer, aur final query dono par group karti hai. `COUNT(*)` har meter ginta hai, aur `COALESCE(SUM(units), 0)` saare unread wala case sambhalta hai. Doosra tareeka: `replace` se code ko JSON array banao aur index se hisse padho. Jab hisse bahut hon to yeh saaf rehta hai, par yeh maanta hai ki hisson mein quotes nahi hain.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein codes (PUNE, T01) do baar, (PUNE, T02) ek baar aur (AGRA, T03) ek baar bante hain, yaani 200, 300 aur 150 units.

**Time complexity:** split ke liye ek scan (`O(N)`), phir grouping aur sorting (`O(N log N)`). Computed hisse `meter_code` ke normal index ka use nahi kar sakte, isliye asli systems inhe alag columns mein rakhte hain.

**Aam galtiyan:** fix positions, sirf transformer label par group karna, aur `COUNT(units)` lagana jab har meter ginna ho.
