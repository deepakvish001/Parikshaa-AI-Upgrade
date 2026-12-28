Sunday Ludo Club apne rules cards ki deewar par taangta hai. Har card `.rules` hai. **`style.css` me cards ko neeche wala roop do, aur har rule usi ek `.rules { }` block ke andar likho jo wahan pehle se hai.** Cards ke bahar kuch nahi badalta.

| Kya | Roop |
|---|---|
| Card ka `h2` | color `rgb(159, 29, 53)` |
| Wo card jis par khud class `star` hai | background `rgb(255, 243, 209)`, border ka rang `rgb(196, 132, 0)` |
| Card ke andar class `star` wali koi bhi cheez | color `rgb(133, 72, 0)`, `font-weight: 700` |
| Card ka button, jab tak us par focus hai, click se ya key se | color `rgb(255, 255, 255)`, background `rgb(35, 58, 140)` |
| Us card ka `h2` jis par khud class `read` hai | color `rgb(84, 90, 117)`, aur beech se ek line |

"Mark as read" button apne card par class `read` lagata hai, aur dobara dabane par hata deta hai.

**Tumhe kya chahiye.** Ek rule doosre rule ke andar baith sakta hai. Wahan `&` ka matlab bahar wala selector hai, aur faisla space karta hai:

```css
.shelf {
  p { … }        /* a p inside a shelf */
  &.tall { … }   /* a shelf that is itself tall */
  & .tall { … }  /* something tall inside a shelf */
}
```

**Example.** "Tea break" ek star wala card hai, isliye card peela hai. Uske andar sirf ek line star wali hai, aur wahi ek line bhoori aur bold hai.
