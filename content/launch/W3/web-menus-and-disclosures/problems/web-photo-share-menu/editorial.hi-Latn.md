## Idea

Yahan teen menus aur unke teen kholne wale hain, aur sab ek hi rules maante hain. Isliye "menu" ke liye alag code aur "submenu" ke liye alag code mat likho. Aise functions likho jo **koi bhi** menu lein, aur HTML ko batane do ki kaun kiska hai: `aria-controls` kholne wale se menu tak le jaata hai, aur wapas bhi.

## Kadam-kadam

**1. Item kiska hai?** Andar wala menu bahar wale ke andar hi hai. Isliye bahar wale menu me seedhi search ko andar ke items bhi milte hain, aur arrows chhupi jagah me chale jaate. Sirf wo rakho jinka sabse paas wala menu yahi hai:

```js
function itemsOf(menu) {
  return [...menu.querySelectorAll('[role="menuitem"]')].filter((item) => item.closest('[role="menu"]') === menu);
}
```

**2. Band karna andar tak jaata hai.** Band menu ke andar koi khula menu nahi rehna chahiye, warna agli baar user ko wo khula milta hai.

```js
function close(menu) {
  closeInside(menu);
  menu.hidden = true;
  openerOf(menu).setAttribute("aria-expanded", "false");
}
```

**3. Kholna pehle padosi ko band karta hai.** `open` kholne wale ke aas-paas ka menu dekhta hai aur uske andar jo khula hai use band karta hai. Ye mouse ke liye hai: click khule `Send to` se seedha `Save as` par ja sakta hai.

**4. Keys ke liye ek listener.** Andar wale menu me dabi key bahar wale se hokar upar jaati hai. Do listeners honge to dono jawab denge, aur ek `Escape` do menus band kar dega. `#share-menu` par ek hi listener ho to sawaal bas itna hai: **focus kis menu me hai?**

```js
const menu = item.closest('[role="menu"]');
```

`Escape` wahi menu band karta hai aur uske kholne wale par focus laata hai. Andar wale menu ke liye wo parent item hai, bahar wale ke liye `Share`. Wahi do lines dono ke liye sahi hain.

**5. Chunna.** Pehle texts padho, phir sabse bahar wale menu se band karo, phir `Share` par focus lao. Chhupa hua item focus nahi rakh sakta.

## Aam galtiyan

- **`Escape` sab band kar deta hai.** User ek kadam peeche jaana chahta tha, aur use phir shuru se chalna padta hai.
- **Saare items ek list me.** `Send to` se `ArrowDown` chhupe item par focus lana chahta hai, aur kuch nahi hilta.
- **"Submenu" ke liye ek variable.** Ek parent item ke saath chalta hai. Do hon to `Save as` doston ki list kholta hai.
- **Ant me sirf bahar wala menu chhupana.** `Share` par agle click par ek andar wala menu pehle se khula hota hai.

## Poora solution

[[code-tabs]]
