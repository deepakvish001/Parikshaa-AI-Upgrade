## Idea

Shuru hone ke times, disabled buttons aur guest wala act, sab ek hi cheez se nikalte hain: order se. Isliye order **ek hi jagah** rakho, `acts` array me. Click sirf array badalta hai, aur kuch nahi. Phir page usi se dobara draw hota hai, aur har hissa apne aap sahi ho jaata hai.

## Kadam-kadam

**1. Sab kuch array se draw karo.** Acts par ek-ek karke chalo aur time saath le chalo:

```js
let start = START;
const rows = acts.map((act, index) => {
  const end = start + act.minutes;
  const row = makeRow(act, index, start);
  if (start <= GUEST && GUEST < end) guest.textContent = act.title;
  start = end;
  return row;
});
show.replaceChildren(...rows);
```

Ek taraf `<=` aur doosri taraf `<`: jo act 7:00 pm par shuru hota hai wo stage par hai, jo 7:00 pm par khatam hota hai wo nahi. Isliye theek ek hi act baithta hai.

**2. Array me move karo.** Act ko nikaalo, phir nayi jagah par daalo:

```js
const [act] = acts.splice(from, 1);
acts.splice(to, 0, act);
draw();
```

Har draw nayi rows banata hai, isliye har button ko pata hai ki uska act ab kis index par hai.

**3. Focus wapas do.** Jo button dabaya gaya tha use `replaceChildren` ne phenk diya. Tab browser focus ko `<body>` par gira deta hai, aur keyboard wale ko page par phir se chalna padta hai. Act ab `to` par khada hai, isliye uski nayi row mil jaati hai:

```js
const row = show.children[to];
const same = row.querySelector(button);
(same.disabled ? row.querySelector("button:enabled") : same).focus();
```

**4. Siron ka dhyaan rakho.** Disabled button par `focus()` kuch bhi nahi karta, aur error bhi nahi deta. Jab act sabse upar pahunchta hai to uska `Move up` disabled hota hai, isliye focus uske `Move down` par jaata hai.

## Aam galtiyan

- **Sirf `<li>` ko sarkana.** List sahi dikhti hai, par times, guest wala act aur array ab bhi purana order batate hain.
- **Pehla index pakde rehna.** Agar rows ek hi baar bani hain aur har click usi waqt ka index leta hai, to pehla move chalta hai aur doosra galat act ko sarkata hai.
- **Focus jagah se dena, act se nahi.** Neeche move karne ke baad purani jagah ka button kisi aur act ka hai. Enter phir dabao aur wo sarak jaata hai.
- **Sirf mouse se try karna.** Ek button par Enter chaar baar dabao: is problem ki har focus wali galti dikh jaati hai.

## Poora solution

[[code-tabs]]
