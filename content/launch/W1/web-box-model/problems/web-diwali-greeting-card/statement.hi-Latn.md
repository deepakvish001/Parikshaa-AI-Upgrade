**`style.css` me `.card` ko `24px` ka `border-radius` aur ek `box-shadow` do, aur `.photo` ko `50%` ka `border-radius`.**

- `border-radius` box ke kone gol karta hai. `8px` jaisi length thoda gol karti hai; `%` value box ke apne size ka hissa hai.
- `box-shadow` chaar values leta hai: right me kitna, neeche kitna, kitni naram (blur), aur rang.

| Kaun | Kya milega |
|---|---|
| `.card` | `24px` gol kone |
| `.card` | shadow: right `0`, neeche `12px`, blur `32px`, rang `rgba(5, 45, 50, 0.5)` |
| `.photo` | `50%` gol kone, yaani poora gol |

- `rgba` ka aakhri number rang ki gehrai hai: `0.5` se aadha page peeche se dikhta hai.
- Har `.photo` square hai, par size alag ho sakta hai. **Open Nani's card** se ek bada photo aata hai, wo bhi poora gol ho.
- Chhote dak ticket ke kone seedhe hi rahen, aur shadow sirf card ki.
