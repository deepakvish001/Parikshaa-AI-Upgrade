Phoolpur Mela stall ki booking web page par leta hai. Aaj page sab kuch jaane deta hai: bina naam ka stall, 500 feet ka front, mela khatam hone ke baad ka din.

`index.html` ke form me chaar fields apne labels ke saath hain. **`index.html` ke chaaron `<input>` tags badlo** taaki browser khud galat booking ko rok le.

1. **Stall name**: bharna zaroori hai.
2. **Front in feet**: number field, bharna zaroori hai. Sabse chhota stall `6` feet ka hai, har agla size `4` feet zyada hai, aur sabse bada `22` ka hai. Yaani sirf 6, 10, 14, 18 aur 22 sahi hain.
3. **First day**: date field, bharna zaroori hai. Mela 12 January 2027 se 18 January 2027 tak hai, aur ye dono din bhi chalte hain.
4. **Helpers**: number field, `1` se `4` tak ke poore numbers. Ye khaali reh sakta hai, kyunki kuch log akele aate hain.

Har field ka `id`, `name` aur label waise hi rakho.

`office.js` taiyaar hai. Browser jis booking ko jaane deta hai, wo use **What the office received** ke neeche likhta hai.

**Example.** `Bangle Corner`, `10` feet, 13 January 2027 aur `2` helpers: office ko milta hai `Bangle Corner: 10 feet from 2027-01-13. Helpers: 2.` `8` feet likhne par office ko kuch nahi milta, aur page par `No booking yet` hi likha rehta hai.
