## Component jo wait karta hai, aur fail bhi ho sakta hai

`Hut` ek chhota `async` component hai. Page aise teen draw karta hai, aur har ek apna data khud maangta hai. Isse page chhota rehta hai, par jo component throw karta hai uske upar yahan error pakadne wala koi nahi, isliye poora page gir jaata hai. Ilaaj ye hai ki failure ko wahin sambhalo jahan uski ummeed hai: `await` ke paas.

```tsx
let groups: string[] | null = null;
try {
  groups = await groupsTonight(hut.id);
} catch (error) {
  console.error(error);
}
```

In lines ke baad kuch fail nahi ho sakta. Jawab nahi mila to `groups` `null` hai, mila to list, aur draw karna bas teen cases me se ek chunna hai.

## Khaali bhi ek jawab hai

"Wahan koi nahi hai" aur "hame pata nahi", ye dono page padhne wale se alag cheezein maangte hain. Chhota `.catch(() => [])` saaf dikhta hai, par wo is farak ko phenk deta hai. Yahi baat us dukaan par bhi lagti hai jiski orders ki list isliye khaali hai ki database band hai.

## Try wahin kyun hai jahan hai

Mann karta hai ki likhein `try { return <Groups id={hut.id} /> } catch { … }`. Ye kuch nahi pakadta. `<Groups />` likhne se `Groups` chalta nahi; bas ek note banta hai ki React use chalaye. React use baad me chalata hai, jab `try` kab ka khatam ho chuka hota hai. `try` tabhi kaam aata hai jab wo `await` ke hi aas-paas ho.

## Logon ke shabd, log ke shabd

Error batata hai ki kaunsa channel aur kaunsa relay. Ye radio theek karne wale ke kaam ka hai, isliye wo `console.error` se server ke log me jaata hai. Visitor ko ek aisa vaakya milta hai jo batata hai ki uske liye iska kya matlab hai.

## Aam galtiyan

- **Page me sab kuch ek `try` me.** Tab ek chup hut un do ko bhi chhupa deta hai jinhone jawab diya.
- **Khaali list par kuch draw na karna.** Naam ke neeche khaali jagah aisi lagti hai jaise page abhi load ho raha ho.
- **Sirf `if (groups)` se jaanchna.** JavaScript me khaali list bhi true ginti hai, isliye uski `length` dekho.

[[code-tabs]]
