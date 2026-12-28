Tara aur Neel ne Diwali ka card banaya hai, par wo page par sapaat pada hai aur uske kone nukeele hain. Do properties use poora kar dengi:

- `border-radius` box ke chaaron kone gol karta hai. `8px` jaisi length unhe thoda gol karti hai. `%` wali value box ke apne size ka ek hissa hoti hai.
- `box-shadow` shadow banata hai. Ye chaar values leta hai, beech me space ke saath: right me kitna, neeche kitna, kitni naram (blur), aur rang.

**`style.css` me rules likho:**

| Kaun | Use kya milega |
|---|---|
| `.card` | `24px` gol kone |
| `.card` | ek shadow: right me `0`, neeche `12px`, blur `32px`, rang `rgba(5, 45, 50, 0.5)` |
| `.photo` | poora gol, `%` me likha hua |

- `rgba` me aakhri number batata hai ki rang kitna gehra hai: `0.5` me aadha page peeche se dikhta hai.
- Har `.photo` square hai, par sabka size ek jaisa nahi. **Open Nani's card** dabane par ek bada photo aata hai, aur use bhi poora gol hona hai.
- Chhote dak ticket ke kone seedhe hi rehte hain, aur shadow sirf card ki hai.

Jaise, mitti ke teen diye ek gol sunehre frame se jhaankte hain, aur card page ke upar tairta hua lagta hai.
