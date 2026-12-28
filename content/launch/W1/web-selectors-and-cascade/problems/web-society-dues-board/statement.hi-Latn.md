Shanti Kunj Society apna maintenance ek board par dikhati hai. Flat ke box me tick ka matlab hai "paid". **`style.css` me chaar baaki rules likho.**

Selector ke andar chaar madadgaar (X, Y koi bhi selector):

- `:not(X)`: X nahi hai.
- `:is(X, Y)`: X hai ya Y hai.
- `:where(X, Y)`: wahi baat, par wazan zero, isliye ek class wala rule isse jeet jaata hai.
- `:has(X)`: andar kahin ek X hai.

`:checked` yaani tick wala box.

1. **Rehne wale.** Har `.flat` jo `.vacant` nahi hai, use `background-color: rgb(255, 255, 255)` milta hai. Khaali flats waise hi.
2. **Paid.** Jab tak box tick hai, `.flat` ko iski jagah `background-color: rgb(214, 238, 221)` milta hai, aur uske `.due` ko `text-decoration: line-through`. Tick hatao to wo phir safed. Ise rule 1 ke neeche likho: wazan barabar ho to baad wala rule jeetta hai.
3. **Headings.** `.wing`, `.notice` aur `.help` ke `h2` ko `color: rgb(150, 48, 22)` milta hai. Page ke sabse upar wala `h2` waisa hi rehta hai.
4. **Links.** `.board` ke andar ke links ko `color: rgb(11, 87, 130)` milta hai. Par `.pay` aur `.receipt` ke rang wahi rehte hain jo `base.css` ek-ek class se deta hai. Bahar ke links waise hi.

"Show wing C" aur flats jodta hai; rules wahan bhi chalte hain. Example: `A-102` tick karo to sirf wahi hara hota hai.
