## Idea

Mann karta hai ki ek list, ek status aur ek timer rakho, aur kuch bhi hone par unhe haath se badlo. Tab der se aaya har answer khatra hai. Iske bajaye answers rakho, **har ek apne word ke neeche**, aur page ko field ke word se nikalne do.

## Kadam dar kadam

**1. Word ke hisaab se answers.** `answers` ek `Map` hai, word se uske songs tak, ya `"failed"` tak. Baaki sab nikala jaata hai:

```tsx
const word = clean(text);
const answer = long ? answers.get(word) : undefined;
const looking = long && answer === undefined;
```

`ra` ka answer der se aaye to `ra` ke neeche jaata hai. Field me `ragini` hai, isliye page par kuch nahi badalta. Jo memory maangi gayi thi wo bhi yahin mil gayi, aur Escape ko sirf text khaali karna hai.

**2. Typing khatam hone ka intezaar.** Effect word ke liye timer chalata hai, aur uska clean-up agle letter par use rokta hai:

```tsx
const timer = setTimeout(() => ask(word), PAUSE);
return () => clearTimeout(timer);
```

**3. Poochne ka ek hi darwaza.** Timer, Enter aur Try again, teeno `ask` ko bulate hain. Wo pooche ja chuke words ka set rakhta hai, isliye Enter ke baad aane wale timer ke paas koi kaam nahi bachta.

**4. Purane songs.** Text badle to jo songs abhi page par hain unhe rakh lo. Wo sirf looking ke waqt dikhte hain.

**5. Focus.** Field aur songs ke buttons milkar stops ki ek line hain, aur arrow ek kadam chalta hai. Nayi list ke baad dekho ki focus usme tha aur ab kahin nahi hai.

## Aam galtiyan

- **Jo aaye wahi dikhana.** `ra` 300 ms leta hai aur `ragini` 50, to galat list jeet jaati hai.
- **Enter par timer na rokna.** Page sahi dikhta hai, par store room se do baar poocha jaata hai.
- **Text ko jaisa likha waisa yaad rakhna.** Tab `RAGINI` ek naya word hai.
- **Focus bhoolna.** Jis song par tum the wo gaya, aur agli key kahin nahi pahunchti.

## Interview me

Paanch minute padho aur states likh lo. Pehle pause wali search, phir der se aaye answers, phir memory aur failure; keys aur focus aakhir me. Zor se batao ki late answer nuksaan kyun nahi kar sakta: interviewer isi ka intezaar karta hai. Phir batao ki tum aur kya jodte, jaise `AbortController` se purani request ko sach me rokna.

## Poora solution

[[code-tabs]]
