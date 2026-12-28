## Sach ek hi jagah

Interview me sabse pehle ye bolo: address hi state hai. Page use padhta hai, form aur links use likhte hain, aur copy koi nahi rakhta. Tab share karna, dobara load karna, Back aur Forward chaar features nahi hain. Wo apne aap mil jaate hain.

Address ke saath `useState` me bhi copy rakho, to baaki ka ghanta dono ko barabar rakhne me jaata hai.

## Raasta

Server se shuru karo, haath se type kiye addresses ke saath. Version 16 me `searchParams` ek promise hai, aur har value ek text, texts ki list ya `undefined` hai. Ek chhote function me unse chaar saaf values banao: jaana hua ward, jaana hua sort, 1 ya usse bada page. Uske baad kisi code ko `abc` ke baare me phir nahi sochna. Phir filter, sort, ginti, aur page kaatna, isi order me. Aakhri page ginti ke baad hi pata chalta hai, isliye page number ki upar wali limit wahin lagti hai.

Form ko chhoone se pehle ise chhe addresses se test karo. Bees minute me mushkil aadha ho gaya, aur wo bina kisi script ke chalta hai.

## Form

`method` GET wala form wahi karta hai jo chahiye: apne fields address me likh deta hai. `next/form` ka `Form` wahi form hai, bas page badalte waqt site dobara load nahi hoti. `&` aur `%` ko browser khud encode karta hai, aur form me `page` ka field nahi hai, isliye nayi search page 1 se shuru hoti hai.

## Kahan galti hoti hai

**Back.** List peeche jaati hai, par fields me pichhli search rah jaati hai. `defaultValue` ek hi baar padha jaata hai, jab field banta hai, aur site ke andar chalne par field wahi rehta hai. Teeno values se bana `key` naye address ke liye naye fields banata hai. Pehle test me ye nahi dikhta, kyunki tum aage hi jaate ho.

**Haath se bane links.** `/ads?q=${q}&page=2` `table` ke liye chalta hai. `&` ke liye search beech me khatam ho jaati hai, aur `+` space ban kar pahunchta hai. `URLSearchParams` inhe sahi likhta hai.

**Page 9999.** End ke aage `slice` khaali list deta hai, aur purane link wala reader "23 ads" dekhta hai par ek bhi ad nahi.

[[code-tabs]]

## Kya poochna hai, aur aage kya

Poocho ki kitne ads honge. 23 ke liye memory me filter karna sahi hai. 50,000 ke liye filter, order aur page database query me jaate hain, index ke saath. Address saaf karne wala function wahi rehta hai; teams use aksar schema library se likhti hain.

Time aur ho to: type karte karte ads dikhao, thoda ruk kar aur `router.replace` ke saath, taaki Back har letter se na guzre. Phir page ka title jisme search ho, aur `robots` ke rules, taaki search engines filters ka har mel na padhein.
