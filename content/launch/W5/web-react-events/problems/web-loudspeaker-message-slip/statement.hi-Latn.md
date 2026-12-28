Mele me log apna message lekar desk par aate hain, aur Kamla use gulabi slip se padhkar sunati hai. Form bana hua hai, par slip khaali rehti hai. **`slip-form.jsx` me component `SlipForm` ko chalao.** Baaki files fixed hain. Labels `Message` aur `Place` waise hi rakho.

Message aur jagah page ke paas rehte hain, aur slip bhi wahi banata hai. `SlipForm` ko ye props me milte hain:

- `text` aur `place` wo hain jo page ke paas abhi hai. **Dono fields hamesha yahi dikhati hain.**
- `places` field `Place` ki list hai. Options pehle se bane hue hain.
- `onText` aur `onPlace` functions hain. Unhe **field ke naye text** ke saath call karo, string ke roop me.

Page ko ye karna hai:

- Slip **har key** ke saath badalti hai, letter mitane par bhi. Spaces waise hi rehte hain jaise type kiye gaye.
- `Place` me nayi choice turant slip par aati hai.
- Buttons `Lost child` aur `New slip` taiyaar hain aur page ke paas jo hai use badalte hain. Tab fields ko naya message aur nayi jagah dikhani hai, aur insaan wahin se aage type kar sakta hai.

Slip 60 letters se khud ulti ginti karti hai. Khaali message par `Nothing to read yet` likha aata hai.

**Example.** `Red bag found` type karo: slip par `Red bag found` aur `47 letters left` aata hai.
