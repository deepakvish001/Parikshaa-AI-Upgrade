## Idea

Pehle sab kuch wahan banao jahan koi nahi dekhta, phir page ko ek baar badlo. Template ki wajah se har element haath se nahi banana padta, aur `textContent` pakka karta hai ki text, text hi rahe.

## Kadam-kadam

**1. Khaali notice ki copy lo.** `<template>` me jo hai wo `template.content` me milta hai. Wo ek hi hai, isliye uski copy lo. `true` matlab "andar ki har cheez ke saath":

```js
const card = template.content.querySelector(".notice").cloneNode(true);
```

**2. Copy ko bharo.** `querySelector` ek element ke andar bhi chalta hai:

```js
card.classList.add(notice.kind);
card.querySelector(".words").textContent = notice.words;
```

`textContent` characters daalta hai. `innerHTML` unhi characters ko HTML ki tarah padhta, aur wo sirf us HTML ke liye theek hai jo tumne khud likha ho.

**3. Cards jama karo.** `DocumentFragment` ek dabba hai jo page par nahi hota:

```js
const cards = document.createDocumentFragment();
for (const notice of list) cards.append(makeNotice(notice));
```

**4. Deewar ko ek baar badlo.** Fragment page par lagane par uske children andar jaate hain, fragment khud nahi. `replaceChildren` usi badlaav me purane notices nikaal deta hai:

```js
wall.replaceChildren(cards);
```

Khaali list par fragment khaali hai, to deewar bhi khaali. Koi `if` nahi chahiye. Array se bhi hota hai: `wall.replaceChildren(...list.map(makeNotice))`.

## Aam galtiyan

- **Logon ke text ke liye `innerHTML`.** `<b>last</b>` bold ho jaata hai aur nishaan gayab. Isse bhi bura, koi ajnabi aisa HTML type kar sakta hai jo har padhne wale ke page me script chala de.
- **Loop ke andar `wall.append`.** Notices sahi hain, par deewar har notice par ek baar badalti hai.
- **`wall.textContent = ""` aur phir `append`.** Pehle call par deewar pehle se khaali thi, isliye ginti 1 hai. Doosre call se ginti 2 ho jaati hai.
- **`cloneNode` nahi.** Pehla notice template se asli wala hi nikaal leta hai. Doosre ke liye kuch bachta nahi, aur script error dekar ruk jaati hai.

## Poora solution

[[code-tabs]]
