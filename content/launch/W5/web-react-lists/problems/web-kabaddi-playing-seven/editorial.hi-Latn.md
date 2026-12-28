## Idea

Page bahut kuch dikhata hai, par uski apni baatein sirf teen hain: **mat par kaun hai, captain kaun hai, aur jagah ka intezaar kaun kar raha hai**. Groups, board ki teen lines, sawaal aur har button ke shabd inhi se nikalte hain. Teen state rakho aur baaki har draw par nikaalo, to koi line purani nahi ho sakti.

## Kadam dar kadam

**1. State ka naam rakho.** `mat` shirt numbers ki list hai, `captain` ek number ya `null`, `waiting` ek number ya `null`. Sawaal tab khula hai jab `waiting` `null` nahi hai. `isChoosing` jaisi doosri state bas usse alag baat keh sakti hai.

**2. Batao ki har button kya karta hai.**

```jsx
function moveOf(player) {
  if (isOn(player)) return waiting === null ? "out" : "swap";
  return player.shirt === waiting ? "cancel" : "in";
}
```

**3. Mat ka har badlaav ek hi function se jaaye.** Wo ek player ko nikaalta hai, doosron ko daalta hai, sawaal khatam karta hai, aur jaane wala captain ho to uska nishaan hata deta hai. Phir Bring out, Send in aur Swap out ek-ek line ke hain, aur koi niyam bhool nahi sakta.

**4. Row bachi to focus bacha.** Focus page ke ek button ka hota hai. React row ko khiskaye to button zinda rehta hai. React nayi row banaye to wo gaya.

```jsx
{[...playing, ...bench].map((player) => <PlayerRow key={player.shirt} … />)}
```

Keys **sirf ek hi list ke andar** milayi jaati hain. `{playing.map(…)}` aur `{bench.map(…)}` saath-saath hon to group badalne wala player ek list chhodta hai aur doosri me naya hota hai, chahe key wahi ho.

**5. Escape.** Key ka press button se uske bahar ke elements tak uthta hai. Bahar wale `div` par ek `onKeyDown` use har button se sunta hai.

## Aam galtiyan

- **`mat.length <= 7`.** Mat par saat hon tab bhi ye true hai, aur aathwa andar chala jaata hai.
- **Captain ko bench par bas chhupana.** Purana number state me hi hai, aur uske lautte hi wapas aa jaata hai.
- **Counts state me rakhna.** Send in unhe badalta hai, Swap out bhool jaata hai.
- **Escape sirf Cancel button par.** Tab tak coach kisi Swap out button par ja chuka hota hai.

## Agar sach me do lists chahiye

Har group ka apna `ul` ho to row dobara banani hi padti hai. Tab yaad rakho ki kiska button dabaya gaya, aur draw ke baad use focus do, ek ref aur ek effect se.

## Poora solution

[[code-tabs]]
