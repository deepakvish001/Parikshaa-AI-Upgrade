## Idea

Jo address humne doosron ko de diya, wo ek vaada hai. Address badle to bhi purana address kuch sach bataye, aur HTTP me har haalat ke liye alag status hai. **Hamesha ke liye jagah badli** to `308`: wahan jao, aur wahi cheez dobara bhejo. **Jaan-boojh kar hataya** to `410`: ab mat poochho. **Kabhi tha hi nahi** to `404`.

## Ek-ek kadam

**1. `308` hi kyun.** Phone shikayat POST kare aur use `301` ya `302` mile, to wo use `GET` bana sakta hai, aur zyadatar clients banate hain. Shikayat bina kisi error ke kho jaati hai. `308` iski ijaazat nahi deta: method aur body wahi rehte hain.

**2. Poore `/bus` ke liye ek niyam.** `app.use("/bus", …)` ke andar Express aage ka hissa kaat deta hai, isliye `req.url` me address ka baaki hissa hota hai, har method ke liye:

```js
app.use("/bus", (req, res) => res.redirect(308, `/routes${req.url}`));
```

`req.url` request ka kachcha text hai: query usme hai, aur `%20` abhi bhi `%20` hai. Hum address ko kholte hi nahi, isliye wapas jodte waqt kuch kho nahi sakta.

**3. Jo hata diya gaya.** `app.use("/lost-parcels", …)` `/lost-parcels/31` par bhi lagta hai aur har method par bhi. Body me batao ki ab kahan poochhna hai: use koi insaan padhega.

**4. Baaki sab.** Saare routes ke baad bina path wala function wo paata hai jiska jawab kisi ne nahi diya. Routes se pehle rakhoge to wahi sabka jawab de dega.

Kaam par log purane address ki requests bhi ginte hain. Jab ginti kuch mahine tak zero rahe, tab ye niyam hataya ja sakta hai.

## Aam galtiyan

- **Sabke liye `301`.** Browser page dikha deta hai, isliye sahi lagta hai. Khoti hai shikayat.
- **`Location` me `req.path`.** Usme query nahi hoti. Purana phone sahi route par pahunchta hai, par galat bhasha me.
- **`Location` me `req.params.no`.** Express use decode kar chuka hai. Route `C/12` aaya tha `C%2F12` ban kar aur jaata hai `C/12` ban kar, jo koi aur hi address hai.
- **`410` ke liye `app.get`.** Jo purana phone POST karta hai use ab bhi `404` milta hai, jaise galti hamari ho.

## Poora solution

[[code-tabs]]
