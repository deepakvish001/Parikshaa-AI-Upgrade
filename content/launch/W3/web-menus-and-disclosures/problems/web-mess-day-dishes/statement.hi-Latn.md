**`script.js` likho** taaki ek waqt ek hi din khula ho, pinned dinon ko chhodkar. HTML, CSS pakke.

Har `.day` me din naam wala `.toggle`, `.dishes`, aur andar `.pin`. HTML me `Monday` khula; wahin se shuru.

**Din button**

- **Band** din: khule. Baaki khule band, par **pinned** rahein.
- **Khule** din: sirf wo band, pinned ho tab bhi. Band hone par pin hate, dobara khulne par pinned nahi.

**`Pin`**

- Pin kare; agla click unpin.
- Tab kuch khule/band nahi. Unpinned din agla din khulne par band, baaki jaise.

**Page kya kahe**

| | Haan | Nahi |
|---|---|---|
| Din khula? `.toggle` `aria-expanded` | `"true"` | `"false"`, `.dishes` `hidden` |
| Pinned? `.pin` `aria-pressed` | `"true"` | `"false"` |

Kai din pinned ho sakte hain, sab baar baar chale.

**Example.** Monday pin, Tuesday kholo: dono khule. Friday kholo: Tuesday band, Monday aur Friday khule.
