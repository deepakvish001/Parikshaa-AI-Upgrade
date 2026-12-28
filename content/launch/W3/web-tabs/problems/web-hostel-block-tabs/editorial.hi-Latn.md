## Idea

Tabs sirf cheezein chhupane wale buttons nahi hain. Page ko sunne wale insaan ko teen baatein pata chalni chahiye: ye teenon ek saath ke hain, ye wala khula hai, aur neeche ka box iska content hai. Aur sirf keys chalane wala wahi keys chahta hai jo baaki har tab set me chalti hain. Roles aur attributes baatein batate hain, aur chhoti script unhe sach rakhti hai.

## Kadam-kadam

**1. Shuruaati haalat HTML me likho.** Band tab aur uska panel:

```html
<button class="tab" id="tab-godavari" type="button" role="tab"
        aria-controls="panel-godavari" aria-selected="false" tabindex="-1">Godavari</button>
<div class="panel" id="panel-godavari" role="tabpanel" aria-labelledby="tab-godavari" hidden>…</div>
```

Ab script chalne se pehle hi page sahi hai, aur kuch jhapakta nahi. `aria-controls` tab se panel ki taraf ishaara karta hai, `aria-labelledby` wapas.

**2. Ek function tab kholta hai.** Wo saare tabs par jaata hai aur har ek ko on ya off karta hai:

```js
function open(chosen) {
  for (const tab of tabs) {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  }
}
```

Wo kabhi nahi poochhta ki pehle kaun khula tha. Isliye do blocks ek saath khule rah hi nahi sakte.

**3. Keys sambhalo.** Key ko ek jagah me badlo, phir wo tab kholo aur us par focus lao:

```js
if (key === "ArrowRight") return (at + 1) % tabs.length;
if (key === "ArrowLeft") return (at - 1 + tabs.length) % tabs.length;
```

`%` line ko gol bana deta hai: aakhri ke ek baad 0 aata hai. `+ tabs.length` number ko 0 se neeche nahi jaane deta, kyunki JavaScript me `-1 % 3` `-1` hota hai. `preventDefault()` bulao, warna `Home` aur `End` page ko scroll bhi kar dete hain.

**4. Tab key ke liye ek hi stop.** Sirf khule tab ka `tabIndex` 0 hai. Wahan se agla stop panel ka link hai. Ise roving tabindex kehte hain: 0 chunaav ke saath chalta hai.

## Aam galtiyan

- **Sirf `click`.** Enter aur Space chalte hain, kyunki ye buttons hain, par arrows kuch nahi karte.
- **Chunaav khiskana par focus nahi.** Tab agli arrow key ab bhi purane tab se shuru hoti hai.
- **Tab key ke teen stops.** Dus tabs hon to keyboard wale ko text tak pahunchne ke liye dus baar dabana padega.
- **Khule tab ke liye class.** Wo rang lagati hai, par kuch kehti nahi. `aria-selected` dono karta hai.

## Poora solution

[[code-tabs]]
