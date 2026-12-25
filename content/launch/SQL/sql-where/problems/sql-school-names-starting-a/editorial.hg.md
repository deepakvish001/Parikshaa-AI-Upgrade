## Samasya

**Un students ka naam aur class dikhao jinka naam A se shuru hota hai.**

Sample me Anita aur Arjun ko bulaya jata hai. Rohit aur Neel ko nahi.

## Samasya samjho

Poore naam humein pata nahi, sirf shuruaat pata hai. Isliye `=` kaam nahi aata: `name = 'A%'` aisa naam dhoondhta hai jo sach me do characters A aur percent ho.

> **Note:** `LIKE` pattern me `%` ka matlab kitne bhi characters hai, zero bhi, aur `_` ka matlab theek ek. SQLite ka `LIKE` English letters ka chhota bada farak bhi nahi dekhta.

## Hal tak pahuncho

Naam Asha, Al, Aishwarya, Ravi aur Meena socho.

**Kyun ye example?** Al aur Aishwarya dikhate hain ki length se farak nahi padna chahiye. Ravi aur Meena ke andar a hai, par wo A se shuru nahi hote.

## Code likho

Pehle letter likho aur uske baad `%`: `'A%'`. Aage bhi `%` laga doge to letter kahin bhi mil jayega. Doosra tab text range use karta hai: `'A'` se `'B'` se pehle tak (ye end shaamil nahi).

[[code-tabs]]

## Jaancho aur seekho

Arjun par pattern baithta hai: A, phir kuch bhi. Rohit ka pehla letter R hai, to nahi baithta.

Koi naam A se shuru na ho to result khali hai. Do students ka naam aur class same ho sakta hai, aur dono ko bulana hai, isliye `DISTINCT` mat lagao.

**Time complexity:** har row ek baar check hoti hai, `O(n)`.

**Aam galtiyan:** "shuru hota hai" ke liye `'%A%'` likhna, length pata na ho tab `_` lagana, aur `LIKE` ki jagah `=` likhna.
