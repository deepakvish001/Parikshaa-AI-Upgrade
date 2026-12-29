**`style.css` me chaar baaki rules likho.** Flat ke box me tick matlab "paid". X, Y koi bhi selector:

- `:not(X)`: X nahi.
- `:is(X, Y)`: X ya Y.
- `:where(X, Y)`: wahi, par wazan zero, to ek class wala rule jeet jaata hai.
- `:has(X)`: andar kahin X hai.

`:checked` yaani tick wala box.

1. **Rehne wale.** Har `.flat` jo `.vacant` nahi, ko `background-color: rgb(255, 255, 255)`. Vacant waise hi.
2. **Paid.** Box tick ho to `.flat` ko `background-color: rgb(214, 238, 221)`, aur `.due` ko `text-decoration: line-through`. Tick hatao to phir safed. Ise rule 1 ke neeche likho: barabar wazan par baad wala jeetta hai.
3. **Headings.** `.wing`, `.notice`, `.help` ke `h2` ko `color: rgb(150, 48, 22)`. Page ke upar wala `h2` wahi.
4. **Links.** `.board` ke links ko `color: rgb(11, 87, 130)`. Par `.pay` aur `.receipt` ke rang wahi jo `base.css` ek class se deta hai. Bahar ke links wahi.

"Show wing C" aur flats jodta hai; rules wahan bhi. Example: `A-102` tick karo to sirf wahi hara.
