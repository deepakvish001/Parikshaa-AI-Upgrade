## Idea

Purani row ko jodo: 50 + 30 + 20 yaani 100 per cent. Sirf columns hi row ko bhar dete hain, aur uske upar `16px` ke do gaps aur aate hain. Row ko 32 px chahiye jo uske paas hain hi nahi, isliye aakhri column bahar dhakel diya jaata hai.

Per cent hamesha **poori** width se gina jaata hai. Use gap ka pata nahi hota. `fr` unit ko hota hai: wo sirf **gaps ke baad bachi hui** width baantta hai.

## Kadam-kadam

**1. Per cent ki jagah hisse likho.** Anupaat wahi rehta hai, 5, 3 aur 2:

```css
.row {
  display: grid;
  column-gap: 16px;
  grid-template-columns: 5fr 3fr 2fr;
}
```

311 px ki row me grid pehle 32 nikaalta hai. Bache hue 279 px ke 10 hisse bante hain, har ek 27.9 px ka. Ab columns aur gaps milkar theek row jitne chaude hain, kisi bhi width par.

**2. Chhote phone par dekho.** 320 px par November ke bill me ek row ab bhi tedhi hai. "Thuvaramparuppu" ko apne 5 hisson se zyada jagah chahiye, isliye uska column phail jaata hai.

Ye grid ka niyam hai: `fr` wala column apne content ki sabse chhoti width se patla nahi hota, aur text ke liye wo aam taur par sabse lamba shabd hota hai. Har `.row` apna alag grid hai, isliye sirf yahi row khisakti hai, aur uski quantity baakiyon ke neeche seedh me nahi rehti.

**3. Column ko shabd se chhota hone do.** `minmax` column ko ek sabse chhota aur ek sabse bada size deta hai. Sabse chhota `0` rakho:

```css
.row {
  grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 2fr);
}
```

Ab hamesha hissa hi jeetta hai. Shabd ko usi me aana padta hai, aur pehle se diya hua `overflow-wrap: break-word` use do lines me tod deta hai.

Isi nateeje ka ek doosra tarika bhi hai. `5fr 3fr 2fr` rehne do aur khud cells ko chhota hone do:

```css
.row > * {
  min-width: 0;
}
```

## Aam galtiyan

- **Sirf `5fr 3fr 2fr`.** Laptop par sahi dikhta hai, aur October ka bill har jagah sahi hai. Patle phone par ek lamba shabd galti dikha deta hai.
- **Gap hata dena.** 100 per cent phir se baith jaata hai, par ab columns aapas me chipak gaye, aur lamba item seedha apni quantity se ja lagta hai.
- **Per cent thode kam kar dena.** `46.3% 27.8% 18.5%` ek laptop par sahi dikhta hai. Row chhoti hoti hai par gap `16px` hi rehta hai, isliye phone par daam phir line ke end se aage nikal jaate hain.
- **`auto` columns.** Har row apne hi shabd naapti hai, isliye har row ke columns alag ho jaate hain.

## Poora solution

[[code-tabs]]
