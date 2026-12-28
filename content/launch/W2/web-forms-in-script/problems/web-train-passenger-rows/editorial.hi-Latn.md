## Idea

Logon ne jo type kiya wo page ki rows me hi hai. Isliye rows dobara mat banao: **ek** row jodo ya **ek** hatao, baaki ko mat chhuo. Uske baad ek function numbers aur buttons ko theek kar deta hai.

## Kadam-kadam

**1. Template ki copy banao.** Uska `content` page par nahi hai, isliye copy banao aur use apni ids do:

```js
made += 1;
for (const label of copy.querySelectorAll("label")) {
  const field = copy.querySelector(`#${label.htmlFor}`);
  field.id = `${field.id}-${made}`;
  label.htmlFor = field.id;
}
```

`made` ginta hai ki **ab tak** kitni rows bani hain. Wo kabhi kam nahi hota, isliye `name-3` doosri baar aa hi nahi sakti.

**2. Sab theek karo.** `tidy()` abhi maujood rows par chalta hai. Index se legend milta hai, aur length tay karti hai ki kaunse buttons disabled hain.

**3. Phir focus le jao.** Dabaya hua `Remove` button ja chuka hai, aur uske saath focus bhi. Isliye focus `Add passenger` par jaata hai. Pehle `tidy()` bulao: 6 rows par wo button abhi disabled hai, aur disabled button focus nahi leta.

**4. Rows padho.** `data.getAll("name")` saare naam page ke order me deta hai. Ages aur berths usi index par hain, kyunki har row me har ek theek ek baar hai.

## Aam galtiyan

- **Saari rows dobara banana.** Asha type hua, doosri row judi, aur uska naam gayab.
- **Rows ki ginti se id.** Teen rows, pehli hatayi, ek jodi: phir se row number 3, isliye `name-3` do baar hai. Ab naye label `Name` par click doosri row me jaata hai.
- **Number sirf ek baar dena.** Ravi gaya, aur page kehta hai `Passenger 1`, `Passenger 3`.
- **Sirf band karna.** Chhathi row ke baad `Add passenger` disabled hi rehta hai, 5 rows par bhi.

## Poora solution

[[code-tabs]]
