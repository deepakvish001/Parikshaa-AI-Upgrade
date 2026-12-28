## Idea

List ke andar list kehti hai "ye sab uske hain". Screen par hum ye baayein taraf ki khaali jagah se dekh lete hain. Code me ye sirf ek cheez batati hai: andar wali list kahan khadi hai. Use apne step ke `<li>` ke andar hona chahiye.

## Bas ek `</li>` khiskao

Zyada log pehle step ko band karte hain aur phir helpers ki list likhte hain:

```html
<ol>
  <li>Clean the hall</li>
  <ul>
    <li>Nikhil folds the mats</li>
  </ul>
</ol>
```

Dikhne me lagbhag wahi hai. Par ab `<ul>` seedha `<ol>` ke andar hai, step ke bagal me, step ke andar nahi. Nikhil kisi ka nahi raha. Step ka `</li>` andar wali list ke neeche le jao:

```html
<ol>
  <li>Clean the hall
    <ul>
      <li>Nikhil folds the mats</li>
    </ul>
  </li>
</ol>
```

Ab screen reader (page ko bol kar padhne wala program) kehta hai: "4, Clean the hall, list, 2 items".

## Kaunsi list kahan?

- Bahar order zaroori hai, isliye `<ol>`. Khaana rassi se pehle hai, aur safai sabse aakhir me.
- Andar order zaroori nahi, isliye `<ul>`. Arun aur Fathima saath saath kaam karte hain.
- Har `<ol>` sirf apne `<li>` ginta hai. Helpers koi number nahi lete, isliye hall phir se step 4 hai.

Ek manzil aur neeche bhi yahi niyam chalta hai: phool Devika ke `<li>` ke andar hain.

## Aam galtiyan

- **Gehri list ek manzil upar reh gayi.** Phool Devika ke `<li>` ke bagal me hon, to step 1 theek dikhta hai, par phool uske nahi hain.
- **Step 3 me khaali `<ul>`.** Kuch log chahte hain ki har step ek jaisa dikhe. Khaali list un naamon ka vaada karti hai jo kabhi nahi aate.
- **Saare closing tags aakhir me.** Code me ye bahut hain. Har manzil ko do space daayein khiskao, aur har opening tag ko apna closing tag seedha neeche mil jaata hai.

## Poora solution

[[code-tabs]]
