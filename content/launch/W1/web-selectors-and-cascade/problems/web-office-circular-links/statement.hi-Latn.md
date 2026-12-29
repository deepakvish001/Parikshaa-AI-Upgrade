**`style.css` me paanch rules likho.** HTML pakka hai aur classes nahi, par har tag **attributes** me batata hai ki wo kya hai:

- `[name]`: attribute maujood, value ho ya na ho
- `[name="abc"]`: value theek `abc`
- `[name^="abc"]`: `abc` se shuru
- `[name$="abc"]`: `abc` par khatam
- `[name*="abc"]`: kahin bhi `abc`

| Kaun | Property | Value |
|---|---|---|
| links jinka `href` `.pdf` par khatam | `color` | `rgb(170, 24, 44)` |
| links jinka `href` `tel:` se shuru | `color` | `rgb(6, 95, 70)` |
| links jinke `href` me kahin `leave` | `border-color` | `rgb(217, 119, 6)` |
| `download` attribute wale links | `background-color` | `rgb(222, 235, 250)` |
| `li` rows jinka `data-state` theek `new` | `background-color` | `rgb(255, 246, 209)` |

- Ek link par kai rules lagen to sab ka look.
- `pdf-on-phone.html` PDF file nahi, `renewed` `new` nahi, aur `telephone-list.html` phone number nahi.
- `download` akela ya file naam ke saath.
- **Show older circulars** se aur rows aati hain, rules wahan bhi. Baaki wahi.
