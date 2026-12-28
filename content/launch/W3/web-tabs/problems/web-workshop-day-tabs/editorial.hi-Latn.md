## Idea

Page ke do roop hain, aur wo kabhi bhi ek se doosre me ja sakta hai. Do cheezein alag rakhni hain. **User ne kya chuna** (khule din ka number) har badlaav me waisa hi rehta hai. **Page kaisa dikhta hai aur apne baare me kya kehta hai** (roles, `aria-selected`, `hidden`) har roop ke liye naye sire se lagta hai. Agar roop badalne par `chosen` ko koi na chhue, to kuch save karna ya wapas laana nahi padta.

## Kadam-kadam

**1. Ek function jo sab wapas le.** `showTabs` diya hua hai. Uska ulta har wo cheez hatata hai jo `showTabs` lagata hai:

```js
tab.removeAttribute("role");
tab.removeAttribute("aria-selected");
tab.removeAttribute("tabindex");
panels[at].removeAttribute("role");
panels[at].hidden = false;
```

Jaanchne ka aasaan tareeka: dono functions ko saath rakh kar line-line padho. Jo bach gaya wo aadhi haalat hai. Tab screen reader saadi list ke hisse ko "tab panel" kahega, aur user wo tabs dhoondhega jo hain hi nahi.

**2. Wahi sawaal poochho jo CSS poochhta hai.**

```js
const wide = matchMedia("(min-width: 600px)");

function fitScreen() {
  if (wide.matches) showTabs();
  else showList();
}
```

Bracket ke andar ke shabd wahi hain jo `style.css` me hain. Isliye dinon ki row aur roles ek hi pixel par badalte hain, 600 par, na 599 par na 601 par.

**3. Jawab badle to phir poochho.**

```js
listen();
wide.addEventListener("change", fitScreen);
fitScreen();
```

`change` tabhi aata hai jab jawab true se false ya wapas ho, har pixel par nahi. `window` par `resize` listener bhi chalta hai; bas zyada baar chalta hai. Aakhri call pehli nazar ke liye hai, jab abhi kuch badla nahi.

**4. Ek hi baar suno.** `listen()` `fitScreen` ke bahar rehta hai. Dono roop me buttons wahi elements hain. Phone par wo dikhte nahi, to unke listeners bas intezaar karte hain.

## Aam galtiyan

- **Width sirf page khulne par dekhna.** Har phone aur har laptop par sahi hai, jab tak koi phone ghuma na de.
- **Panels dikhana, par roles rakhna.** Aankh ko kaam poora lagta hai.
- **Badi screen par naye sire se shuru karna.** `open(0)` se Day 3 padhne wala Day 1 par wapas bhej diya jaata hai.
- **Har badlaav par listeners lagana.** Phone ek baar ghumane ke baad har arrow key do baar suni jaati hai, aur do din aage jaati hai.

## Poora solution

[[code-tabs]]
