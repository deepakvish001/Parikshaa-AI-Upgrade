Office ke register me har link ek jaisa dikhta hai: file, phone number, web page. HTML pakka hai aur usme classes nahi hain, par har tag apne **attributes** me batata hai ki wo kya hai. CSS unhe square brackets se dhoondhta hai:

- `[name]`: attribute maujood hai, value ho ya na ho
- `[name="abc"]`: value theek `abc` hai
- `[name^="abc"]`: `abc` se shuru
- `[name$="abc"]`: `abc` par khatam
- `[name*="abc"]`: kahin bhi `abc` hai

**`style.css` me paanch rule likho:**

| Kaun | Property | Value |
|---|---|---|
| links jinka `href` `.pdf` par khatam ho | `color` | `rgb(170, 24, 44)` |
| links jinka `href` `tel:` se shuru ho | `color` | `rgb(6, 95, 70)` |
| links jinke `href` me kahin bhi `leave` ho | `border-color` | `rgb(217, 119, 6)` |
| `download` attribute wale links | `background-color` | `rgb(222, 235, 250)` |
| `li` rows jinka `data-state` theek `new` ho | `background-color` | `rgb(255, 246, 209)` |

- Ek link par kai rule lagein, to use sabka roop milta hai.
- `pdf-on-phone.html` PDF file nahi, `renewed` `new` nahi, aur `telephone-list.html` phone number nahi.
- `download` akela ho sakta hai, ya file ke naam ke saath.
- **Show older circulars** se aur rows aati hain, aur rule wahan bhi lagte hain. Baaki sab waisa hi rehta hai.
