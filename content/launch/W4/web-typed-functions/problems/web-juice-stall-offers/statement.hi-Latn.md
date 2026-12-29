**`bill.ts` me type `BillRule` aur function `bestOffer` likho.** Juice stall ke offers me har ek ka naam aur ek function `bill` hai jo nikaalta hai ki kitna dena hai; page sabse sasta dikhata hai. Baaki files fixed hain.

Function ki type aisi dikhti hai: `(name: string) => boolean`. Brackets me wo hai jo function ko diya jaata hai, arrow ke baad wo jo wapas aata hai.

**`BillRule`** ko ek glass ka price, glasses ki ginti, aur dopahar se pehle hai ya nahi milta hai, isi order me. Wo bill deta hai, ek number. `offers.ts` me kuch offers teeno use karte hain, kuch nahi.

**`bestOffer(offers, price, glasses, beforeNoon)`** sabse achhe offer ka naam aur dene wali rakam deta hai:

- Sabse chhota bill jeetta hai. Do barabar hon to `offers` me jo pehle hai wo jeetta hai.
- ₹0 se neeche ka bill ₹0 gina jaata hai, compare karte waqt bhi.
- Koi offer price times glasses se chhota na ho, to naam `Full price` aur wahi rakam do.

`rules.ts` me wo lines hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Jo line nikal jaaye wo khud error ban jaati hai, aur Submit fail hota hai. `bill.ts` me `any` ya `as` mat lagao.

**Example.** Sugarcane ₹20 ka hai. Weekday par dopahar ke baad 4 glasses par `Every 4th glass free` aur `₹60` aata hai. 3 glasses par koi offer kaam ka nahi: `Full price`, `₹60`.
