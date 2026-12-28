## Idea

Menu me **focus khud hi haalat hai**. Jis item par focus hai wahi abhi wala item hai, isliye index ka variable nahi chahiye. Phir har key ek hi sawaal hai: is item se agla item kaunsa? Ise ek function me likho jo item lautaye, aur listener chhota rehta hai.

## Kadam-kadam

**1. Har file ki apni duniya.** Loop har file ke liye ek `button`, ek `menu` aur `items` ki list banata hai. Koi search poore page par nahi jaati, isliye menus aapas me mil nahi sakte.

**2. Do chhote functions.** `open(item)` menu dikhata hai aur diye hue item par focus laata hai. `close()` menu chhupata hai aur **focus ko nahi chhoota**. `Tab` aur bahar ke click ko bilkul yahi chahiye. `Escape` aur chunna `button.focus()` khud jodte hain.

**3. Browser ko madad karne do.** `<button>` par `Enter` aur `Space` click bana dete hain. Isliye ek `click` listener kholne ke teen tareeke sambhalta hai, aur menu par ek listener chunne ke teen. Button par `keydown` sirf arrows ko chahiye.

**4. Key se item tak.**

```js
if (key === "ArrowDown") return items[(at + 1) % items.length];
if (key === "ArrowUp") return items.at(at - 1);
```

`items.at(-1)` aakhri item hai, isliye pehli jagah se upar jaana bina aur code ke ghoom jaata hai.

**5. Letter.** Items ko us order me rakho jisme unse poochhna hai: pehle wo jo abhi wale ke baad hain, phir upar se, aur abhi wala sabse aakhir me. Phir pehla jo mile use lo.

```js
const fromHere = [...items.slice(at + 1), ...items.slice(0, at + 1)];
return fromHere.find((item) => item.textContent.toLowerCase().startsWith(key.toLowerCase()));
```

Test `/^[a-z]$/i` sirf akele letters ko andar aane deta hai. `Enter` aur `Escape` lambe naam wali keys hain, aur unhe `E` nahi samajhna chahiye.

**6. Tab.** Menu band karo aur `preventDefault()` mat bulao. Items par `tabindex="-1"` hai, isliye browser khud page ke agle stop par jaata hai.

## Aam galtiyan

- **Har letter par upar se dhoondhna.** `d` har baar `Download` dhoondhta hai, aur `Duplicate` tak pahunch hi nahi sakte.
- **`ArrowUp` pehle item par kholta hai.** Tab aakhri item door hai, jabki wo button se ek key par tha.
- **Menu band, aur focus chhupe hue item par.** Agli key kahin nahi jaati.
- **Arrows ke liye `preventDefault()` bhoolna.** Menu chalta hai, aur neeche page scroll hota hai.

## Poora solution

[[code-tabs]]
