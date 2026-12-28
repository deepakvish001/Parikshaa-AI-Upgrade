Narayanpur mandi me kisaan apni parchi phone par padhte hain. **Bigger text** button unki madad ke liye hai jo chhote letters nahi padh paate, par parchi badalti hi nahi, kyunki us par har size `px` me likha hai. **`style.css` me parchi ke letters aur jagah `rem` me likho, taaki wo button ke saath badhein.**

`1rem` poore page ka, yaani `<html>` element ka, font size hai. Shuru me wo `16px` hai. Button ek baar dabane par `20px` ho jaata hai, doosri baar `24px`, aur **Normal text** use wapas `16px` kar deta hai.

| Hissa | Kya | Shuru me |
|---|---|---|
| `.slip` | padding, chaaron side | `24px` |
| `.crop` | letters | `28px` |
| `.line` | letters | `18px` |
| `.line` | upar aur neeche ki padding | `12px` |
| `.total` | letters | `36px` |
| `.note` | letters | `14px` |

- Shuru me parchi bilkul waisi dikhti hai jaisi abhi hai.
- `.slip` ka border hamesha `2px` hai, sabse bade text ke saath bhi.
- `<html>` ka font size mat badlo; wo button ka kaam hai. Baaki files pakki hain.

Example: `.slip` ki padding 24px hai, aur 24 ÷ 16 = 1.5. Ek baar dabane par wo 1.5 × 20 = 30px hoti hai, do baar dabane par 36px.
