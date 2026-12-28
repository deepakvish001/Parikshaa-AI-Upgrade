Is floor par tum ek powder chunte ho aur dot ko chhoote ho. Dot wo colour le leta hai, aur uska **twin** bhi, yaani beech ki row ke doosri taraf usi jagah wala dot. Ye chalta hai. Par **Undo** kuch wapas nahi laata, aur **Start pattern** bigda hua pattern dikhata hai. **`rangoli.tsx` theek karo.** Buttons ke naam aur id `steps` waise hi rakho.

- **Undo** aakhri step wapas leta hai, dot aur uska twin saath me. Har press ek step aur peeche, pehle step tak. Koi step na bacha ho to button disabled hai.
- **Start pattern** shuru wala floor wapas laata hai. Ye bhi ek step hai, isliye Undo ise wapas le sakta hai.
- **Jisse kuch na badle wo step nahi hai**: dot ko usi colour se chhoona jo usme pehle se hai, ya Start pattern tab dabana jab floor par wahi pattern ho.
- `#steps` batata hai ki Undo kitne steps wapas le sakta hai: `No steps yet`, `1 step`, `2 steps`.
- Undo ke baad tum aage paint kar sakte ho.

**Example.** Green chuno aur row 1, dot 1 ko chhoo do: row 5, dot 1 bhi green hai, aur line kehti hai `1 step`. Row 2, dot 3 ko Yellow se chhoo do: `2 steps`. Undo do baar dabao: chaaron dots phir plain hain, line kehti hai `No steps yet`, aur Undo disabled hai.
