**`index.html` me har block ko uski baat par jachne wala element do.** Abhi do blocks sirf dikhne ke liye table hain, aur asli table list ki tarah type hua hai. Styles tayyar hain.

Har block se poocho:

1. Kya ek baat dhoondhne ko **do** shabd chahiye, jaise din aur din ka hissa? Tab `<table>`.
2. Nahi to, kya order badalne se kaam bigdega? Tab `<ol>`. Koi bhi order chale to `<ul>`.

Niyam:

- Aakhir me ek `<table>`, ek `<ol>` aur ek `<ul>`, har ek apne abhi wale `<section>` me (`ready`, `steps`, `water`). Headings wahi.
- List me har cheez ya step ek `<li>` hai, unhi shabdon me. Dash ya number type mat karo.
- Table ka `<caption>` `Hours with water` hai. Pehli row `Day`, `Morning`, `Afternoon`, `Evening`, sab `<th>`, `scope="col"`.
- Phir har din ki ek row, notice ke order me. Din `<th>` hai, `scope="row"`.
- Baaki nau cells `<td>`. Unme sirf hours, ya `No water`.

Example: Thursday ki row: `Thursday`, `6 to 8`, `1 to 2`, `7 to 9`.
