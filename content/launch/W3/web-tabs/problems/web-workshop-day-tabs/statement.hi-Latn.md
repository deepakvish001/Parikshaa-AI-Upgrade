Patang workshop ke page par har din ka ek tab hai. Phone par `style.css` dinon ki row chhupa deta hai, isliye Day 2 aur Day 3 tak koi pahunch nahi sakta. **`script.js` badlo** taaki phone saadi list dikhaye. HTML aur CSS pakke hain.

**600px aur usse badi width: tabs, jaise abhi hain**

- `.days` par `role="tablist"` hai aur uska naam `Workshop days` hai, har button par `role="tab"` hai aur har `.panel` par `role="tabpanel"`.
- Ek din khula hai: uske button par `aria-selected="true"` aur `tabindex="0"` hai, baaki do par `"false"` aur `-1`. Sirf usi ka panel dikhta hai.
- Click din kholta hai. `ArrowRight` aur `ArrowLeft` agla aur pichhla din kholte aur focus karte hain, aur kinaron par ghoom kar aate hain.

**600px se kam: list**

- Teenon panels dikhte hain, ek ke neeche ek, har ek apni heading ke saath.
- Kuch bhi nahi kehta ki ye tabs hain: kisi element par un teen roles me se koi nahi hai, aur kisi par `aria-selected` nahi hai.

**Jab page khula ho aur width badle**

- Page turant sahi roop leta hai, dono taraf, baar-baar.
- Khula din yaad rehta hai. Page khulne par wo Day 1 hai, phone par bhi.
- Ek key press ab bhi ek hi din khiskati hai.

**Example.** 800px par Day 3 khula hai. 599px par teenon din dikhte hain. 600px par phir tabs hain, aur sirf Day 3 dikhta hai.
