Tara aur Neel ka Diwali card sapaat pada hai, kone nukeele hain. Do properties use poora karti hain:

- `border-radius` box ke chaaron kone gol karta hai. `8px` jaisi length unhe thoda gol karti hai. `%` wali value box ke apne size ka ek hissa hoti hai.
- `box-shadow` shadow banata hai. Ye chaar values leta hai, beech me space ke saath: right me kitna, neeche kitna, kitni naram (blur), aur rang.

**`style.css` me `.card` ko `24px` ka `border-radius` aur ek `box-shadow` do, aur `.photo` ko `50%` ka `border-radius`:**

| Kaun | Use kya milega |
|---|---|
| `.card` | `24px` gol kone |
| `.card` | ek shadow: right me `0`, neeche `12px`, blur `32px`, rang `rgba(5, 45, 50, 0.5)` |
| `.photo` | `50%` gol kone, jisse wo poora gol ban jaata hai |

- `rgba` me aakhri number batata hai ki rang kitna gehra hai: `0.5` me aadha page peeche se dikhta hai.
- Har `.photo` square hai, par sabka size ek jaisa nahi. **Open Nani's card** dabane par ek bada photo aata hai, aur use bhi poora gol hona hai.
- Chhote dak ticket ke kone seedhe hi rehte hain, aur shadow sirf card ki hai.

Jaise, mitti ke teen diye ek gol sunehre frame se jhaankte hain.
