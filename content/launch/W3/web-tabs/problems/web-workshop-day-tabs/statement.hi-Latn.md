**`script.js` badlo** taaki phone workshop ke din saadi list me dikhaye. Abhi phone day row chhupa deta hai, to Day 2 aur Day 3 tak pahunch nahi. HTML aur `style.css` pakke.

**600px se upar: tabs**

- `.days` `role="tablist"`, naam `Workshop days`, har button `role="tab"`, har `.panel` `role="tabpanel"`.
- Ek din khula: button `aria-selected="true"`, `tabindex="0"`; baaki `"false"`, `-1`. Sirf uska panel.
- Click din kholta hai. `ArrowRight`/`ArrowLeft` agla/pichhla din kholte aur focus karte hain, gol.

**600px se kam: list**

- Teeno panels dikhein, ek ke neeche ek, apni heading ke saath.
- Tabs ka koi nishaan nahi: koi element un teen roles wala nahi, aur `aria-selected` kisi par nahi.

**Width badle tab**

- Page turant sahi roop le, dono taraf, baar baar.
- Khula din yaad rahe. Shuru me Day 1, phone par bhi.
- Ek key press ek hi din.

**Example.** 800px par Day 3. 599px par teeno din. 600px par phir tabs, sirf Day 3.
