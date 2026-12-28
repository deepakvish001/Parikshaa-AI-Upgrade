Camp khaali blood bags sheher ke blood bank se mangwata hai. Bank jawab dene me thoda waqt leta hai, aur tab tak page kuch nahi kehta. Isliye log phir se dabate hain. Pichhle hafte 12 ki jagah 24 bags aa gaye.

Form sahi bhejta hai, aur `app/actions.ts` taiyaar hai. `components/order-form.tsx` badlo, taaki buttons dikhayein ki kya chal raha hai:

- **Jab form bheja ja raha ho**, tab dabaya hua button `Sending…` kehta hai (ek hi `…` character ke saath). Doosre button ke words wahi rehte hain.
- Us waqt koi button nahi dabta. Do jaldi clicks ek hi order hain.
- **Kaam hone par** dono buttons par phir apne words hote hain, wo dab sakte hain, aur list me order dikhta hai.
- **Bags** khaali hone par browser form ko rok de, to kuch bheja nahi ja raha. Isliye kuch nahi badalta.

Dono buttons apne `name` aur `value` se alag hain: kaunsa dabaya gaya, ye action `kind` padhkar jaanta hai. Ise rehne do.

**Example.** List me `O+: 12 bags (ordered)` hai. `O-` chuno, `3` likho aur **Order now** dabao. Ab buttons `Sending…` aur `Keep as draft` hain, dono disabled. Thodi der me list me `O-: 3 bags (ordered)` bhi hai, aur pehla button phir `Order now` kehta hai.
