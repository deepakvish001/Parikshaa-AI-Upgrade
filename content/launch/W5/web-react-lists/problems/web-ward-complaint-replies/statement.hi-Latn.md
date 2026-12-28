Ward office is page par shikayaton ka jawab deta hai. Abhi kai reply boxes saath khule rehte hain, box band hote hi aadha likha jawab kho jaata hai, aur **Send** kuch nahi karta. **`board.jsx`, `complaint-card.jsx` aur `reply-box.jsx` badlo.** Baaki files fixed hain. Texts, labels, class `complaint` aur `aria-expanded` waise hi rakho.

- **Ek waqt me ek box.** **Reply** apne card ka box kholta hai aur baaki koi bhi box band karta hai. Wahi button phir dabao to box band. Har button ka `aria-expanded` isi hisaab se `true` ya `false` hai.
- **Draft rukta hai.** Box phir kholo to tumhara chhoda hua text usme hai. Har card ka apna text hota hai.
- Band card jisme draft hai, `Draft kept` dikhata hai. Khula card nahi dikhata, na wo jo khaali hai ya jisme sirf spaces hain.
- **Send** text ko, kinaron ke spaces hata kar, usi card ke andar class `replies` wali list ka aakhri `li` banata hai. Phir draft khaali hota hai aur box band.
- Kuch nahi ya sirf spaces: **Send** kuch nahi karta, aur box khula rehta hai.

**Example.** Drain is blocked kholo aur `A team comes at 4` likho. Street light is out kholo: pehla box band hota hai aur uska card `Draft kept` dikhata hai. Drain is blocked phir kholo: tumhara text wahin hai.
