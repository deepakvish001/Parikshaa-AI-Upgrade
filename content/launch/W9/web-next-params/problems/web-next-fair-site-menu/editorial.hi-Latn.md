## Idea

Page ko `params` aur `searchParams` milte hain. Layout ko address milta hi nahi, aur ye jaan-boojh kar hai: pages badalte hain par wo rehta hai, isliye shuru me padhi hui cheez jaldi purani ho jaati. Jis hisse ko address chahiye wo client component hona chahiye. Browser me use har kadam ka pata chalta hai.

`usePathname()` address ka path deta hai, `?` ke baad wale hisse ke bina, aur path badalne par component ko phir se banata hai.

| Address | `usePathname()` |
|---|---|
| `/` | `/` |
| `/workshops/spinning` | `/workshops/spinning` |
| `/food?day=sunday` | `/food` |

## Kadam dar kadam

**1. Menu ko client component banao**, pehli line `"use client"`. Sirf menu ko: layout aur saare pages server par hi rehte hain. Menu ab bhi server ke HTML me hai, sahi link par nishaan ke saath.

**2. Path poocho**, `next/navigation` ke `usePathname()` se.

**3. Har link ke liye tay karo.** Wo apne page par current hai, ya uske neeche ke page par. "Neeche" ka matlab: wahi address, **phir ek slash**.

```tsx
function isCurrent(href: string, pathname: string): boolean {
  if (pathname === href) return true;
  return href !== "/" && pathname.startsWith(`${href}/`);
}
```

Home ka apna rule chahiye, kyunki har address `/` se shuru hota hai.

**4. Nishaan** `aria-current="page"` se lagao. Screen reader isse "current page" bolta hai, aur CSS bhi yahi attribute use karta hai. Isliye aisa nahi ho sakta ki nishaan aankh ke liye sahi ho aur kaan ke liye galat. `undefined` dene par attribute lagta hi nahi.

`useSelectedLayoutSegment()` bhi hai. Root layout me wo apne neeche ka pehla folder deta hai, dono pages ke liye `workshops`, aur home par `null`.

## Aam galtiyan

- **Saare links ke liye `pathname.startsWith(href)`.** Tab Home par har page me nishaan rehta hai.
- **Slash bhool gaye.** `/workshops-for-schools` bhi `/workshops` se shuru hota hai, aur do links par nishaan lag jaata hai.
- **Sirf `pathname === href`.** `/workshops/spinning` par kahin nishaan nahi hai.
- **Ek hi baar chalne wale effect me `window.location.pathname`.** Pehle page ke liye sahi hai. Click ke baad layout wahi rehta hai, effect dobara nahi chalta, aur nishaan wahin khada rehta hai.

[[code-tabs]]
