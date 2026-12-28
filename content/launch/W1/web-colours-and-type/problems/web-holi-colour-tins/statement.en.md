Savita fills four tins with powder for Holi. The maker has sent the colours on a slip, but he writes them in three ways. Until they are on the page, every tin is plain grey. **In `style.css`, give each tin its background colour and its word colour.** The HTML and `page.css` are fixed.

CSS can write one colour in three ways. This orange is the same each time:

- hex: `#ff8800`, two digits each for red, green and blue
- amounts from 0 to 255: `rgb(255, 136, 0)`
- hue, saturation and lightness: `hsl(32, 100%, 50%)`

The slip:

| Class | Tin | Words |
|---|---|---|
| `.tin-haldi` | hex F4C20D | hue 20, saturation 60%, lightness 15% |
| `.tin-gulal` | hue 330, saturation 80%, lightness 40% | hex FFF0F6 |
| `.tin-mehendi` | red 24, green 110, blue 62 | hex EAF7D2 |
| `.tin-neel` | hex 1F3FA8 | red 232, green 240, blue 255 |

- The word colour is for all the words on that tin: name, what it is made of, weight and price.
- The powder on top takes the colour of its tin by itself.
- The rest of the page keeps its colours.

Example: the haldi tin becomes a strong yellow with dark brown words.
