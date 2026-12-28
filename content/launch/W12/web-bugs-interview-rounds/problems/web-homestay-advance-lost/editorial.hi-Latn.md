## Pehle maine kya dekha

Maine Mrs Banerjee ka bill khola. "Payments taken" ke neeche unke teeno hain: 4,000, 3,500 aur 8,000. Thoda upar likha hai "Advance ₹3,500". Yaani paisa khoya nahi hai. Ek hi page ek hi baat do baar batata hai, aur dono milte nahi.

Database me ye do jagah hain: `payments` ki list, aur ek number `advance` jo booking me rakha hai. Jab ek cheez do jagah likhi ho, to poochho ki doosri wali kaun likhta hai.

## Galti kahan thi

`money.js` me payment list me jaata hai, aur phir:

```js
await bookings.updateOne({ _id: booking }, { $set: { [kind]: amount } });
```

`$set` purane ki jagah naya rakh deta hai. Pehle payment ke baad ye sahi lagta hai, kyunki usse pehle kuch tha hi nahi. Doosra payment pehle ko bahar kar deta hai. Maine ek aise guest par try kiya jiska koi payment nahi tha: 2,000, phir 1,500, aur bill ne kaha 1,500.

```js
await bookings.updateOne({ _id: booking }, { $inc: { [kind]: amount } });
```

Yahi line `final` bhi likhti hai. Isliye jo guest jaate waqt aadha cash aur aadha phone se deta hai, uske saath bhi yahi hota tha.

## Phir maine kya poochha

Ab naye payments sahi hain. Par Mrs Banerjee ka bill ab bhi 3,500 kehta hai. Galti ruk gayi, aur usne pichhle hafton me jo likha wo wahin hai. Kya sahi number ab bhi pata chal sakte hain? Haan: payments ki list kabhi galat nahi thi.

Safai likhne se pehle maine wo bookings dhoondhi jo ajeeb dikhti hain aur sahi hain. Colonel Rathore ka advance 3,000 hai aur payment ek bhi nahi. Wo `fromBook` hai, kaagaz ki kitaab se. Jo sirf payments jodta hai, wo unka paisa kha jaata hai.

## Purani kitaabon ka repair

Server start hone par, sunne se pehle, har booking ko poora jod milta hai:

```js
const advance = fromBook + (paid.get(`${id} advance`) ?? 0);
const final = paid.get(`${id} final`) ?? 0;
await bookings.updateOne({ _id: id }, { $set: { advance, final } });
```

Yahan `$set` sahi hai, kyunki poora jod naye sire se nikla hai. Wo ye nahi poochhta ki pehle wahan kya tha, isliye sau baar chale to bhi ant wahi hai. Sahi bookings ko wahi number milta hai jo unka tha.

## Chhote repair kyun kaafi nahi

- **Sirf `$inc`**: aaj se sahi, aur jinhone zyada diya unhe kabhi pata nahi chalta.
- **Sirf bill par jodna**: bill sahi, list aur accountant ki kitaabein nahi. `advance` agle insaan ke liye ab bhi galat hai.
- **Start par jo kam hai wo jodna**: ek baar sahi. Agla restart use phir jod deta hai.
- **Kaagaz ki kitaab ke bina payments**: Mrs Banerjee ka bhala, Colonel ka nuksaan.

## Agli baar jaldi kaise dikhe

Jo do baar ho sakta hai, use do baar karke dekho. Aur jo bug kuch *likhta* hai, uske baad ek doosra sawaal poochho: wo ab tak kya likh chuka hai? Jo repair bina darr ke dobara chal sake, wo poora sach rakhta hai, fark nahi jodta.

## Poora solution

[[code-tabs]]
