## Idea

Teen baatein rakho: dono lists, haath me kaun hai, aur **us runner ko kahan se uthaya tha**. Key khud kuch nahi sarkati. Wo sirf chahi hui jagah batati hai, ek list aur ek index. Ek function, `carry`, rules dekhta hai aur naam ko sarkata hai. Isliye sarkane ka har tareeka wahi rules maanta hai.

## Kadam-kadam

**1. Data me naam sarkao.** Pehle nikaalo, phir daalo:

```js
const from = placeOf(name);
lists[from.list].splice(from.index, 1);
lists[to.list].splice(to.index, 0, name);
```

Naam nikalne ke baad `to.index` seedha wahi jagah hai jo use milni chahiye, ek kadam neeche jaane par bhi. Doosri list chhoti ho to `splice` naam ko uske aakhir me rakhta hai, isliye chhoti list aur khaali list ke liye alag code nahi chahiye.

**2. Rules ek hi jagah poocho.** Room tabhi gina jaata hai jab list badalti hai:

```js
if (to.list !== from.list) {
  if (to.list === "Team" && lists.Team.length === TEAM_ROOM) {
    said.textContent = "Team is full";
    return;
  }
} else if (to.index === from.index || lists[to.list][to.index] === undefined) return;
```

**3. Wapas ka raasta ek hi baar yaad rakho.** `pickUp` `{ name, from: placeOf(name) }` rakhta hai. Koi kadam `from` ko nahi badalta, isliye Escape pehli jagah dhoondh leta hai, runner kitni bhi door gaya ho.

**4. Draw karo, focus do, batao.** Draw naye buttons banata hai, aur focus wala button chala jaata hai. Isliye `show` runner ka naya button dhoondhta hai, us par focus karta hai aur line likhta hai. `#said` par `role="status"` hone se screen reader use bolta hai.

**5. Button jo deta hai wo lo.** Space aur Enter button ko pehle se click karte hain, isliye uthane ke liye ek `click` listener kaafi hai. Arrows ke liye `preventDefault()` bulao, warna page bhi scroll hota hai.

## Haath jodna

Log drag bhi karna chahte hain. **Is problem ke checks dragging ko test nahi karte**, par wo yahan achhe se baithta hai: pointer bhi ek chahi hui jagah batata hai, aur usi `carry` par khatam hota hai. Jo press hilta hai wo drag ban jaata hai:

```js
let grip = null;

board.addEventListener("pointerdown", (event) => {
  const name = event.target.closest(".runner")?.textContent;
  if (name === undefined || event.button !== 0) return;
  grip = { id: event.pointerId, name, x: event.clientX, y: event.clientY, moving: false };
});

board.addEventListener("pointermove", (event) => {
  if (event.pointerId !== grip?.id) return;
  if (!grip.moving) {
    // Up to 6 px it is still a click.
    if (Math.hypot(event.clientX - grip.x, event.clientY - grip.y) < 6) return;
    grip.moving = true;
    board.setPointerCapture(event.pointerId);
    pickUp(grip.name);
  }
  const to = placeUnder(event);
  if (to !== null && held !== null) carry(to);
});
```

`setPointerCapture` is pointer ke aage ke saare events `board` ko bhejta hai, chahe wo page se bahar chala jaaye. Capture `board` par karo, button par nahi: har draw buttons ko phenk deta hai, aur capture bhi unke saath chala jaata.

Jagah screen ke boxes se aati hai. Hum un doosron ko ginte hain jinka beech pointer se upar hai:

```js
function placeUnder({ clientX, clientY }) {
  const list = Object.keys(boxes).find((name) => {
    const box = boxes[name].getBoundingClientRect();
    return box.left <= clientX && clientX <= box.right;
  });
  if (list === undefined) return null;
  const others = [...boxes[list].querySelectorAll('[aria-pressed="false"]')];
  const above = others.filter((runner) => {
    const box = runner.getBoundingClientRect();
    return box.top + box.height / 2 < clientY;
  });
  return { list, index: above.length };
}
```

Phir ant. `pointerup` rakh deta hai; `pointercancel` (call aa gayi, ya browser ne touch le liya) wapas le jaata hai:

```js
function letGo(event, finish) {
  if (event.pointerId !== grip?.id) return;
  if (grip.moving && held !== null) finish();
  grip = null;
}
window.addEventListener("pointerup", (event) => letGo(event, putDown));
window.addEventListener("pointercancel", (event) => letGo(event, goBack));
```

CSS ki ek line browser ko scroll karne se rokti hai jab ungli runner par chalti hai:

```css
.runner { touch-action: none; }
```

## Aam galtiyan

- **Har kadam par wapas ka raasta naya karna.** Tab Escape sirf ek kadam wapas leta hai.
- **Har move par limit poochhna.** Tab bhari hui team me koi jagah nahi badal sakta.
- **Escape ke baad focus bhoolna.** Wo kadam bhi lists draw karta hai.
- **Sirf dragging.** Keys ke bina bahut log page use hi nahi kar sakte.

## Poora solution

[[code-tabs]]
