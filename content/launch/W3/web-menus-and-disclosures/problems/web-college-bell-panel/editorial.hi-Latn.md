## Idea

Chhota panel teen tareekon se band hota hai, aur har tareeke me focus ki sahi jagah alag hai. Sirf `Escape` ka matlab hai "mujhe wapas le chalo". Click ya Tab key ka matlab hai "main wahan ja raha hoon", aur tab page user ko wapas na kheenche. Isliye panel band karne wala function **focus ko nahi chhoota**. Wo sirf Escape ka code jodta hai.

## Kadam-kadam

**1. Haalat ke liye ek function.**

```js
function show(open) {
  panel.hidden = !open;
  bell.setAttribute("aria-expanded", String(open));
}
```

**2. Escape.** Document par suno, kyunki focus kahin bhi ho sakta hai. Panel band ho to turant laut jao, warna Escape search field se focus chheen lega.

```js
if (event.key !== "Escape" || panel.hidden) return;
show(false);
bell.focus();
```

**3. Bahar ka click, aur hati hui row.** Aam test hai `event.target.closest("#notice-box")`. `Mark as read` ke click ke peeche chalo: pehle list ka listener row hata deta hai. Phir click document tak pahunchta hai. Uska target wahi button hai, par ab page me us button ke koi parent nahi. `closest` ko kuch nahi milta, aur panel band ho jaata hai. Event ka path isse bacha hai, kyunki browser use pehle listener ke chalne se pehle likh leta hai:

```js
if (!event.composedPath().includes(box)) show(false);
```

**4. Tab se nikalna.** `focusout` upar tak jaata hai, isliye box par ek listener andar ki har focus jaane ki khabar sunta hai. `relatedTarget` wo element hai jise focus milta hai:

```js
const next = event.relatedTarget;
if (next !== null && !box.contains(next)) show(false);
```

Click seedhe text par pade to ye `null` hota hai, panel ke andar bhi. Wo case click listener ka hai.

**5. Row jaane ke baad.** Focus uske button par tha, isliye focus ko nayi jagah chahiye. Heading par `tabindex="-1"` hai, aur wahan se Tab agle notice par jaata hai.

## Aam galtiyan

- **Har baar band karte waqt `bell.focus()`.** User search field me click karta hai, type karta hai, aur kuch nahi aata.
- **Hate hue element par `closest`.** Panel har `Mark as read` ke baad band ho jaata hai, aur kisi cheez se nahi.
- **`box.contains(null)` `false` hota hai.** `null` ka test na ho to panel ki heading par click use band kar deta hai.
- **Sirf click aur Escape.** Tab se focus aage chala jaata hai, aur panel page ko dhake rehta hai.

## Poora solution

[[code-tabs]]
