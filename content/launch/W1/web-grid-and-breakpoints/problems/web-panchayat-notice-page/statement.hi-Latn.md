**`style.css` me page ka layout likho.** HTML pakka hai: `.page` me paanch hisse, `.top`, `.water`, `.notices`, `.contacts` aur `.foot`, isi order me.

**`800px` se kam par** paanchon ek ke neeche ek, isi order me.

**`800px` se** page is map par, teen barabar columns ke saath:

```
+----------+----------+----------+
| top      | top      | water    |
+----------+----------+          |
| notices  | notices  | water    |
+----------+----------+----------+
| contacts | foot     | foot     |
+----------+----------+----------+
```

- Do khaanon me likha hissa dono aur beech ki jagah leta hai. To `.water` `.top` aur `.notices` milakar jitna ooncha.
- Har hissa map me apni jagah poori bhare.
- Hisson ke beech `16px` har width par; `.page` ke bahari kinaron par nahi.
- 320 px se upar sideways scroll nahi.

`.page` ki max width (`1136px`) aur padding di hai; rehne do.

**Example:** 1280 px par har column `368px`. Header `752px`, water box `368px`. 799 px par ab bhi ek column.
