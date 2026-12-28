## Idea

Website files ka ek folder hai. Har page ek file hai, aur link bas kisi doosri file ka naam hai. Jab tum `See the fees` dabaate ho, browser theek `fees.html` naam ki file dhoondhta hai. Mil gayi to khul jaati hai. Nahi mili to dikhane ko kuch nahi hai.

## Kadam-kadam

**1. File.** Bahut se web servers `Fees.html` aur `fees.html` ko do alag files maante hain, aur naam me space ho to address ganda dikhta hai. Isliye har file ke liye ek hi aadat rakho: chhote akshar, aur space ki jagah hyphen.

**2. Apna frame.** Naya page pehle page ke baare me kuch nahi jaanta. Use wahan se na styles milti hain, na language. Isliye use poora frame phir se chahiye. Copy karna theek hai, par title badalna zaroori hai: dono page khule hon to ek hi naam ke do tab kisi ke kaam ke nahi.

**3. Icon.** `rel` batata hai ki file kis kaam ki hai, `href` batata hai ki kaunsi file:

```html
<link rel="icon" href="icon.svg">
```

`<link>` ko tum styles se jaante ho. Sirf `rel` ka shabd naya hai. Browser icon ko tab par aur bookmarks me dikhate hain.

**4. Description.** Page ke baare me ek sachchi line. Search engine use title ke neeche dikha sakta hai, aur logon ko chunne me madad milti hai. Wo tumhare page se koi aur text bhi le sakta hai.

## Aam galtiyan

- **Nayi file me sirf teen texts.** Page khulta hai, par safed aur saada, kyunki use `style.css` se kuch nahi jodta.
- **Copy me purana title reh gaya.** Page par ye nahi dikhega. Tab ko dekho.
- **`href` me galat naam.** `icon.png` aur `icon.svg` ek nahi hain. Browser kuch nahi kehta aur koi tasveer nahi dikhata.
- **Description body me likha.** Phir wo page ki ek aur line hai, description nahi.

## Poora solution

[[code-tabs]]
