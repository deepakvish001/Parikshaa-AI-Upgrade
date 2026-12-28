Farida ke result page par paanch tabs hain, par `Overall`, `Sem 3` aur `Sem 4` abhi nahi nikle. Roles aur shuruaati haalat HTML me hain. **`script.js` likho.** Baaki files pakki hain.

Tab tab tak **locked** hai jab tak us par `aria-disabled="true"` hai. Exam office ke `Publish` buttons use `"false"` kar dete hain, aur phir wo tab baaki jaisa hi hai.

**Click**

- Aise tab par jo locked nahi hai: wo khulta hai. Sirf uska panel dikhta hai. Us par `aria-selected="true"` aur `tabindex="0"` hai; baaki tabs par `"false"` aur `-1`. `#hint` khaali ho jaata hai.
- Locked tab par: na kuch khulta hai na band hota hai. `#hint` kehta hai `Sem 3 is not out yet`, us tab ke text ke saath.

**Key, jab focus kisi tab par ho**, ye tab kholti aur focus karti hai:

| Key | Tab |
|---|---|
| `ArrowRight` | agla jo locked nahi hai; aakhri jagah ke baad pehli se aage |
| `ArrowLeft` | pichhla jo locked nahi hai; pehli jagah se pehle aakhri se peeche |
| `Home` | pehla jo locked nahi hai |
| `End` | aakhri jo locked nahi hai |

Arrows us tab se ginte hain jis par focus hai. Click ke baad wo locked tab bhi ho sakta hai.

**Example.** Shuru me `Sem 2` par `ArrowRight` `Sem 1` kholta hai. `Publish Sem 4` ke baad wo `Sem 4` kholta hai, aur `Sem 3` ab bhi chhoot jaata hai.
