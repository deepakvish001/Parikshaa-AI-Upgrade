**`style.css` me `.rules` cards ko neeche wala look do, har rule usi ek `.rules { }` block ke andar.** Cards ke bahar kuch na badle.

| Kya | Look |
|---|---|
| Card ka `h2` | color `rgb(159, 29, 53)` |
| Card jis par khud class `star` | background `rgb(255, 243, 209)`, border colour `rgb(196, 132, 0)` |
| Card ke andar class `star` wali cheez | color `rgb(133, 72, 0)`, `font-weight: 700` |
| Card ka button, focus ke time, click ya key se | color `rgb(255, 255, 255)`, background `rgb(35, 58, 140)` |
| Class `read` wale card ka `h2` | color `rgb(84, 90, 117)`, beech se line |

"Mark as read" card par class `read` lagata aur hatata hai.

**Kya chahiye.** Rule ke andar rule ho sakta hai. Wahan `&` bahar wala selector hai, aur space faisla karta hai:

```css
.shelf {
  p { … }        /* a p inside a shelf */
  &.tall { … }   /* a shelf that is itself tall */
  & .tall { … }  /* something tall inside a shelf */
}
```

**Example.** "Tea break" star wala card hai, to card peela. Andar sirf ek line star wali, wahi bhoori aur bold.
