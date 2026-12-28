Kelgaon panchayat ko gaon ke liye ek page chahiye: log use ghar par phone me kholte hain, aur office me wo ek screen par laga hai. **`style.css` me page ka layout likho.** HTML pakka hai: `.page` me paanch hisse hain, `.top`, `.water`, `.notices`, `.contacts` aur `.foot`, isi order me.

**`800px` se kam par** paanchon ek ke neeche ek hain, upar wale order me.

**`800px` se** page is map par chalta hai, teen barabar columns ke saath:

```
+----------+----------+----------+
| top      | top      | water    |
+----------+----------+          |
| notices  | notices  | water    |
+----------+----------+----------+
| contacts | foot     | foot     |
+----------+----------+----------+
```

- Jo hissa do khaanon me likha hai, wo dono ko aur unke beech ki jagah ko leta hai. Isliye `.water` utna ooncha hai jitne `.top` aur `.notices` milkar.
- Har hissa map me apni jagah poori bharta hai.
- Hisson ke beech `16px` jagah hai, har width par. `.page` ke bahari kinaron par koi jagah nahi.
- Page 320 px aur usse badi width par kabhi sideways scroll nahi karta.

`.page` ki sabse zyada width (`1136px`) aur uske bahar ki padding di hui hai; unhe rehne do.

**Example:** 1280 px par har column `368px` chauda hai. Header `752px` chauda hai, water wala box `368px`. 799 px par page abhi bhi ek column me hai.
