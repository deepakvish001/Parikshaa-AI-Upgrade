Bittu cycle repair par har taiyaar cycle par ek tag latakta hai. Bittu jaldi me rehta hai, isliye kaam ya charge hamesha nahi likhta, aur wo tags aadhe khaali reh jaate hain. **`repair-tag.jsx` me component `RepairTag` ko aise badlo ki kisi tag me khaali jagah na rahe.** Jo file ise use karti hai, `cycle-shop.jsx`, wo di hui hai.

Har tag ko prop `owner` milta hai, aur `work` aur `charge` mil bhi sakte hain, nahi bhi. Tags unki classes ke saath waise hi rakho, aur unme ye dikhao:

- `owner`: naam
- `work`: kaam. Diya na ho to `General service` dikhao.
- `charge`: rupaye, jaise `₹40`. Diya na ho to `₹80` dikhao. Charge 0 diya hua charge hai: wo repair free hai, aur tag par `₹0` aata hai.

Ise likhne ka ek chhota tareeka hai. Tum props ko function ke brackets me hi alag kar sakte ho: `function Bag({ colour, size = "M" })` ke saath tum `{colour}` likhte ho, `{props.colour}` nahi. `=` ke baad wali value tab lagti hai jab parent wo prop nahi deta.

Buttons **Today** aur **Tomorrow** cycles chunte hain. Wo diye hue hain aur chalte hain.

**Example.** `<RepairTag owner="Imran" work="Brake wires" />` me charge nahi hai, isliye tag par `Imran`, `Brake wires` aur `₹80` aata hai.
