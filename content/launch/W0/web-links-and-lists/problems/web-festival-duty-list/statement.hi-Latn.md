Kisi ne Onam ke din ka plan barah items ki ek hi list me type kar diya. Ab hall ki safai number 10 par hai, aur kisi ko nahi dikhta ki kaun kis kaam me madad karega. Plan aisa hona chahiye:

```text
1. Make the flower carpet
   - Meera draws the circles
   - Devika brings the flowers
       - Marigold for the outside
       - Rose petals for the middle
2. Serve lunch on banana leaves
   - Arun lays the leaves
   - Fathima serves the rice
3. Pull the rope together
4. Clean the hall
   - Nikhil folds the mats
   - Sana takes the leaves to the compost pit
```

Ek list ke andar doosri list aa sakti hai. Andar wali list **usi `<li>` ke andar** baithti hai jiski wo hai: uske shabdon ke baad, uske `</li>` se pehle.

```html
<ol>
  <li>Boil the rice
    <ul>
      <li>Ravi washes it</li>
      <li>Tara lights the stove</li>
    </ul>
  </li>
  <li>Eat</li>
</ol>
```

**`index.html` me list ko ye shakal do:**

- Bahar ek `<ol>`, chaar `<li>` ke saath: ye steps hain, inka order zaroori hai.
- Step 1, 2 aur 4 me ek ek `<ul>` hai, do helpers ke saath. Helpers me order zaroori nahi.
- `Devika brings the flowers` ke andar ek aur `<ul>` hai, uske do phoolon ke saath.
- Step 3 sabke liye hai, isliye usme andar **koi** list nahi, khaali wali bhi nahi.

Niyam:

- `<ol>` aur `<ul>` ke theek andar sirf `<li>` aa sakta hai. Do `<li>` ke beech rakha `<ul>` kisi ka nahi hota.
- Baarah ke baarah text waise hi rahenge, har ek ek hi baar. Na number type karo, na dash.

Example: `Arun lays the leaves` ek hare box me `Serve lunch on banana leaves` ke neeche hai, aur browser sirf 1 se 4 tak ginta hai.
