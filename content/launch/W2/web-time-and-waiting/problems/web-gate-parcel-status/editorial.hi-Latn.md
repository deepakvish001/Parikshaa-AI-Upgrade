## Idea

Server se sawaal ke teen chehre hote hain: **intezaar**, **jawab mila**, **fail hua**. Teeno page par dikhne chahiye. `async` aur `await` se wo ek hi function ki teen jagahein ban jaate hain: `await` se pehle, uske baad, aur `catch` me. Jo end me har haal me hona hai wo `finally` me jaata hai.

## Kadam-kadam

**1. Ek sawaal ka ek function.** Form aur Try again dono ko wo chahiye, isliye room uska input hai:

```js
async function ask(roomNo) { … }
```

**2. Intezaar se pehle.** `Looking for room 214…` likho, button disable karo, Try again chhupao. Ye sab turant chalta hai, kyunki function sirf `await` par rukta hai.

**3. Intezaar aur jawab.**

```js
try {
  const parcel = await findParcel(roomNo);
  // null, or { from, shelf }
}
```

`null` ek **jawab** hai, failure nahi: register khula aur usme kuch nahi tha. Isliye `parcel.from` padhne se pehle uski jaanch karo.

**4. Failure.** Promise reject ho to `await` error phenkta hai, aur code `catch` me chala jaata hai. Wahan maafi wali line likho aur Try again dikhao.

**5. Hamesha.**

```js
finally {
  find.disabled = false;
}
```

`finally` achhe jawab ke baad bhi chalta hai aur failure ke baad bhi. Ek jagah ek line, aur button kabhi band nahi reh sakta.

**6. Yaad rakho kya poochha tha.** Message padhte-padhte field badal sakta hai. Isliye `ask` apna room `askedFor` me rakhta hai, aur Try again wahi use karta hai.

## Aam galtiyan

- **Button sirf jawab ke baad chalu karna.** Register na khule to page atak jaata hai aur reload karna padta hai.
- **`parcel` `null` ho tab `parcel.from` padhna.** Isse `try` ke andar error aata hai, `catch` use pakad leta hai, aur page gate ko dosh deta hai jabki usne theek jawab diya tha.
- **Try again ko kabhi na chhupana.** Tab wo "Looking for…" ke saath khada rehta hai, aur ek aur press doosra sawaal shuru kar deta hai.
- **`await` bhoolna.** `await` ke bina `parcel` khud promise hota hai, aur page `undefined` kehta hai.

## Poora solution

[[code-tabs]]
