**`index.html` me barah items ki ek list ko is nested plan me badlo.** Abhi hall ki safai number 10 par ek akeli line hai:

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

Andar wali list **usi `<li>` ke andar** hoti hai jiski wo hai: uske shabdon ke baad, uske `</li>` se pehle.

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

- Bahar ek `<ol>`, chaar `<li>` ke saath: ye steps hain, inka order zaroori hai.
- Step 1, 2 aur 4 me ek ek `<ul>`, do helpers ke saath; helpers ka order zaroori nahi.
- `Devika brings the flowers` ke andar ek aur `<ul>`, uske do phoolon ke saath.
- Step 3 sabka hai, isliye usme **koi** andar wali list nahi, khaali bhi nahi.

Niyam:

- `<ol>` aur `<ul>` ke theek andar sirf `<li>` aa sakta hai.
- Barah ke barah text wahi rahen, har ek ek baar. Na number type karo, na dash.

Example: `Arun lays the leaves` hare box me `Serve lunch on banana leaves` ke neeche hai, aur browser sirf 1 se 4 tak ginta hai.
