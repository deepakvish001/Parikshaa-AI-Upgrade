## Idea

Kuch elements click hone par apne aap kuch karte hain. Link apna address kholta hai. Aapka listener **pehle** chalta hai, aur browser saare listeners ke khatam hone tak rukta hai. Phir wo poochhta hai: kya kisi ne `event.preventDefault()` bulaya? Agar haan, to wo apna hissa chhod deta hai.

Isliye page do tareeke se chalta hai. Script ke bina links asli pages par le jaate hain. Script ke saath wahi links panel bharte hain.

## Kadam-kadam

**1. Sirf wahi links chuno jinhe badalna hai.**

```js
const links = document.querySelectorAll("a[data-route]");
```

Chauthe link par `data-route` nahi hai, use listener nahi milta, aur wo aam link hi rehta hai.

**2. Safar roko, phir dikhao.**

```js
link.addEventListener("click", (event) => {
  event.preventDefault();
  show(event.currentTarget);
});
```

Click link ke andar ke number par pad sakta hai, isliye `currentTarget` lo.

**3. Panel ko data se banao.** `link.dataset.route` hi `ROUTES` ki key hai. `replaceChildren` ek hi baar me purane stops hatata hai aur naye laga deta hai.

**4. Nishaan ko aage badhao.** Pehle saare links se `aria-current` hatao, phir khule hue route par lagao.

Link par `Enter` bhi `click` banata hai, isliye keyboard ke liye alag code nahi chahiye.

## Aam galtiyan

- **`preventDefault` nahi.** Panel palak jhapakne tak bharta hai, aur phir browser `route-12.html` par hota hai.
- **`return false`.** Ye purane `onclick` attribute me chalta hai. `addEventListener` wale listener ka return koi nahi dekhta, aur page chala jaata hai.
- **Har link ko rokna.** Tab `All routes as a page` kuch bhi nahi karta, ek mara hua link.
- **Purana nishaan chhod dena.** Teen clicks ke baad teen routes khule hone ka daava karte hain.

Asli site par Ctrl ya Cmd daba kar kiye gaye clicks ko jaane do (`event.ctrlKey`, `event.metaKey`), kyunki log naya tab aise hi kholte hain.

## Poora solution

[[code-tabs]]
