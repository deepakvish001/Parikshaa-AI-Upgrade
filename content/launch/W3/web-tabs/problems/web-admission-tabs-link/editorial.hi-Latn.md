## Idea

Ab tab badalne ke kai raaste hain: click, key, link, `Back`, aur dost ka bheja address. Har raasta apne tareeke se tab khole to koi ek chhoot jaayega. Isliye **address ko sach maano**. Sab kuch address badalta hai, aur ek function page ko uske hisaab se kar deta hai.

## Kadam-kadam

**1. Address se tab tak.**

```js
const hashOf = (tab) => tab.id.replace("tab-", "#");
const tabFor = (hash) => tabs.find((tab) => hashOf(tab) === hash) ?? tabs[0];
```

Address purana ho sakta hai, ya haath se likha hua. `?? tabs[0]` un saare hashes ka jawab hai jo kisi tab ka naam nahi hain, khaali wale ka bhi.

**2. Ek function page banata hai.** `show()` `location.hash` padhta hai aur har tab aur har panel ko on ya off karta hai.

```js
window.addEventListener("hashchange", show);
show();
```

`hashchange` link par click ke baad aur `Back` ke baad aata hai. Page khulne par wo nahi aata, isliye bheje hue link ke liye aakhri line zaroori hai.

**3. Click sirf address likhta hai.** `location.hash = hashOf(tab)` history me ek kadam jodta hai, aur baaki kaam `hashchange` karta hai.

**4. Key use bina kadam ke likhti hai.**

```js
history.replaceState(null, "", hashOf(tabs[to]));
show();
tabs[to].focus();
```

Jo arrows se aakhri tab tak jaata hai wo beech walon se guzarta hai. Har ek ka kadam bane to `Back` un sab se hokar chalega. `replaceState` naya address abhi wale ki jagah rakh deta hai. Wo `hashchange` nahi bhejta, isliye `show()` hum khud bulate hain.

**5. Link ka focus.** Jis link par click hua wo apne panel ke saath gaayab ho jaata hai, aur keyboard wala user kahin ka nahi rehta. Panel ka click listener usse pehle focus tab par le jaata hai. Ye sirf link ke liye hai, `show()` me nahi: warna `Back` har press ke baad focus kho deta.

Panels ki id `panel-fees` hai, `fees` nahi. Isliye browser ko scroll karne ke liye kuch nahi milta, aur page apni jagah rehta hai.

## Aam galtiyan

- **Sirf `hashchange` sunna.** Click karte waqt sab chalta hai, aur bheja hua link pehla tab kholta hai.
- **Hash par bharosa karna.** `#2025` ke liye `document.querySelector` ko kuch nahi milta, aur agli line script rok deti hai.
- **Keys ke liye bhi `location.hash`.** `Back` dabane se pehle ye kisi ko dikhta nahi.
- **Sach ki doosri copy.** Khule tab ka variable pehle `Back` par hi galat ho jaata hai.

## Poora solution

[[code-tabs]]
