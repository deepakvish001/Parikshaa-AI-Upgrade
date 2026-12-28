Phool mandi me rates din bhar badalte hain. Kharidne wala ek flower chunta hai aur sirf bade hare panel ko dekhta hai. Wahan purana rate ho to paise ka nuksaan hai. **`flower-rates.jsx` me component `FlowerRates` ko chalao.** Baaki files fixed hain. Ids `flowers` aur `picked` waise hi rakho, aur har flower ka ek button uske naam aur rate ke saath.

Component ko `flowers` milta hai, yaani abhi ki list. Har flower me `id`, `name` aur `rate` hai. Button Next rates nayi list deta hai. Flower ki `id` wahi rehti hai, par uska rate aur list me uski jagah badal sakti hai, aur wo khatam bhi ho sakta hai.

- Flower par click use chunta hai. Uske button par `aria-pressed="true"` aata hai, baaki sab par `"false"`.
- `#picked` chune hue flower ko **abhi ke rate** ke saath dikhata hai: `Rose: ₹120 a kilo`.
- Naye rates ke baad bhi wahi flower chuna rehta hai, aur panel uska naya rate dikhata hai.
- Kuch chuna na ho, ya chuna hua flower abhi ki list me na ho, to panel par `Pick a flower` hai aur koi button pressed nahi hai.
- Wo flower baad ki kisi list me wapas aaye, to phir se chuna hua dikhta hai.

**Example.** Rose chuno: `Rose: ₹120 a kilo`. Next rates dabao: `Rose: ₹140 a kilo`.
