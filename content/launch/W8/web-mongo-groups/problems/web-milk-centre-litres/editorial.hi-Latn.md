## Idea

Pipeline kadmon ki ek line hai. Pehle kadam ko poora collection milta hai; baad wale har kadam ko **sirf wahi milta hai jo pichle ne diya**. Yahan do kadam kaafi hain: us din ke pours rakho, phir bahut saare pours se har centre ka ek document banao.

## Ek-ek kadam

**1. Din rakho.** `{ $match: { day } }` wahi filter leta hai jo `find` leta hai. Iske baad baaki din gaye.

**2. Har centre ka ek document.** `$group` un sab documents ko saath rakhta hai jinka `_id` ek hai:

```js
{ $group: { _id: "$centre", litres: { $sum: "$litres" }, pours: { $sum: 1 } } }
```

- `_id` batata hai ki group kis cheez se banta hai. `"$centre"`, dollar ke saath, matlab *field centre ki value*. Dollar ke bina wo seedha shabd "centre" hai, aur saare pours ek hi group me gir jaate hain.
- `$sum: "$litres"` group me us field ko jodta hai.
- `$sum: 1` har document ke liye 1 jodta hai, yaani unhe ginta hai.

Sirf wahi fields nikalti hain jinka naam aap lo. `member` aur `day` ab nahi hain.

Example me Kagal ke teen pours (6.5, 3 aur 5) ek document ban jaate hain: 14.5 litres, 3 pours.

## Filter pehle kyun

`$group` ke baad `day` bacha hi nahi, isliye wahan `day` par `$match` ko kuch nahi milta. Aur jo filter pehle aata hai wo index use kar sakta hai aur aage ke har kadam ke liye kam documents chhodta hai. **Jitna jaldi ho sake filter karo.**

## Aam galtiyan

- **`pours: { $sum: "$pours" }`**: pours me aisi koi field nahi, aur kuch-nahi ka jod 0 hai.
- **Members ginna** jab sawaal pours ka ho: subah aur shaam dono waqt aane wala ek hi baar gina jaata hai.
- **Din ka filter hi nahi**: khaate ke pehle din sahi, uske baad hamesha galat.

Ek kadam kya karta hai ye dekhna ho to pipeline ko thodi der wahin khatam karo aur jawab dekho.

## Poora solution

[[code-tabs]]
