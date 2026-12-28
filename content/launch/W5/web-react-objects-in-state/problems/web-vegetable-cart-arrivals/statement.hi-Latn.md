Mandi ke gate se chhah thele andar aaye hain. Ek khareedar unhe doosre order me dekhna chahta hai, par chaar buttons theek se kaam nahi karte. **`cart-list.jsx` me component `CartList` ko theek karo.** Baaki files fixed hain. Id `first`, class `who` aur buttons ke naam waise hi rakho.

Har button saare chhah thele apne order me dikhata hai:

- **As they came**: `carts.js` wala order. Page isi se shuru hota hai.
- **Last cart first**: aane ka order, ulta.
- **Cheapest first**: ek kilo ke sabse kam daam se sabse zyada tak.
- **Dearest first**: sabse zyada daam se sabse kam tak.

Aakhri do me barabar daam wale thele usi order me rehte hain jisme wo aaye.

Button hamesha wahi order deta hai, usse pehle chahe jo dabaya ho. Usi par doosra click kuch nahi badalta.

Jo order dikh raha hai uske button par `aria-pressed="true"` hai, baaki teen par `"false"`.

Line `#first` sabse pehle aaye thele ka naam batati hai. Wo hamesha kehti hai `First at the gate: Ramesh, 5:10`.

**Example.** Cheapest first par click karo: Bhola, Sunita, Mohan, Ramesh, Iqbal, Kaveri. As they came par click karo: Ramesh, Sunita, Iqbal, Kaveri, Mohan, Bhola.
