Pinky apne mitti ke gullak me sikke daalti hai. Sikke ko girne me 500 ms lagte hain, aur wo tabhi gina jaata hai. Jab wo jaldi karti hai, sikke kho jaate hain. **`gullak.jsx` me component `Gullak` se har sikka ginwao.** Baaki files fixed hain. `fall.js` ka `fall(landed)` ek sikka giraata hai aur neeche pahunchne par `landed` ko call karta hai. Ids aur buttons ke shabd waise hi rakho.

- `#saved` andar ke rupaye dikhata hai, jaise `₹8`.
- `#coins` dikhata hai ki andar kitne sikke hain: `0 coins`, `1 coin`, `3 coins`. Wo rupayon ke saath hi badalta hai.
- **Drop ₹1**, **Drop ₹2** aur **Drop ₹5** ek ek sikka daalte hain. Doosre sikke abhi gir rahe hon tab ka click bhi gina jaata hai.
- **Drop one of each** teen sikke ek saath daalta hai, ₹1, ₹2 aur ₹5. Teeno gine jaate hain.

Gullak `savedRupees` aur `savedCoins` se shuru hota hai. Pinky ka apna khaali hai. Doosra button Dadi ka laata hai, jisme 31 sikkon me ₹120 hain.

**Example.** Pinky ke khaali gullak se shuru karo. `Drop one of each` par click karo aur turant `Drop ₹5` par. Jab sab gir chuke, to likha hai `₹13` aur `4 coins`.
