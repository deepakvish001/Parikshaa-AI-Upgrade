Lata Tai roz wahi tiffin bhejti hain, jab tak tum 9 baje tak kuch aur na bolo. Page tumhara usual box dikhata hai, par uske buttons abhi kuch nahi karte. **`tiffin-box.jsx` me component `TiffinBox` ko chalao.** Baaki files fixed hain. Ids `slip` aur `usual` aur buttons ke naam waise hi rakho.

Aaj ka box usual box se shuru hota hai. Har button ek cheez badalta hai aur baaki ko waisa hi chhodta hai:

- **One roti more** aur **One roti less** rotis ko ek se badalte hain. Ginti 1 se 6 tak rehti hai: 1 par kam wala button disabled hai, 6 par zyada wala.
- **Half rice** ya **Full rice**, **Mild** ya **Hot**: har jodi me se ek chuna hua hai.
- **Pickle** achaar daalta hai, aur agle click par nikaal deta hai.

Chune hue buttons par `aria-pressed="true"` hai, baaki par `"false"`. Pickle ke liye bhi yahi hai.

`#slip` hamesha aaj ka box batata hai, `box.js` ke `inWords` ke shabdon me. `#usual` hamesha usual box batata hai, aaj tum chahe jo chuno.

**Back to my usual** aaj ke box ko phir se usual box bana deta hai.

**Example.** Shuru me slip kehti hai `3 rotis, half rice, mild, no pickle`. Full rice par click karo: `3 rotis, full rice, mild, no pickle`. Phir Hot par click karo: `3 rotis, full rice, hot, no pickle`.
