**Result page ke paanch tabs ke liye `script.js` likho**, jinme `Overall`, `Sem 3`, `Sem 4` abhi nahi nikle. Roles aur shuruaati state HTML me; baaki files pakki.

Tab **locked** hai jab tak `aria-disabled="true"`. `Publish` buttons use `"false"` karte hain, phir wo baaki jaisa.

**Click**

- Unlocked tab: khule. Sirf uska panel. Us par `aria-selected="true"`, `tabindex="0"`; baaki `"false"`, `-1`. `#hint` khaali.
- Locked tab: kuch na khule na band. `#hint` `Sem 3 is not out yet`, us tab ke text se.

**Tab par focus ho to key** kholti aur focus karti hai:

| Key | Tab |
|---|---|
| `ArrowRight` | agla unlocked; aakhri jagah ke baad pehli se |
| `ArrowLeft` | pichhla unlocked; pehli se pehle aakhri se |
| `Home` | pehla unlocked |
| `End` | aakhri unlocked |

Arrows focus wale tab se ginte hain, jo click ke baad locked bhi ho sakta hai.

**Example.** Shuru me `Sem 2` par `ArrowRight`: `Sem 1`. `Publish Sem 4` ke baad `Sem 4`, `Sem 3` ab bhi skip.
