**Write `basket.tsx` and `basket-panel.tsx`**: the basket of a shop that sells cloth by the half metre. The top line, the shelf and the panel show one basket, and `shop.tsx` hands nothing down. `useBasket` gives what `Basket` in `cloth.ts` describes. Keep the names, classes, ids, labels and texts.

- **Half a metre** at each **Add**, `+` and `−`. New cloths go to the end.
- **The roll** is shared: the shelf shows what is left. At its end nothing more is added, and `+` has `aria-disabled="true"` but keeps the focus.
- **A row goes** with **Remove**, or with `−` at 0.5 m. Then the panel says `Took out Indigo check` beside a button **Undo**, which has the focus.
- **Undo** brings the row back with its metres, at its old place, and the focus goes to its **Remove** button. Any other change to the basket takes the offer away.
- **The rebate** is 10% of the cloth from exactly ₹1,000 on, in whole rupees: the paise of the rebate are dropped. Below that it is `₹0.00`. Every sum is right to the paisa.

Submit does not pass with a type error.

**Example.** Add Indigo check twice and Plain white once: 1.5 m, `₹494.00`, no rebate. With 3 m of Indigo check alone the cloth is `₹1,171.20`, the rebate `₹117.00`, to pay `₹1,054.20`.
