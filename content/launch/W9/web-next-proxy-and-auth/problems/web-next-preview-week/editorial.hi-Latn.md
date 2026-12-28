## Ek page, kai requests

Reader ek address kholta hai, lekin uske baad browser style sheet, kuch scripts aur logo bhi maangta hai. `matcher` na ho to proxy inme se har ek ke liye chalta hai, `public/` ki files ke liye bhi. Agar wo sabko redirect kar de, to browser CSS maangta hai aur use `/coming-soon` ka HTML milta hai. Page bina colours aur tooti hui picture ke saath aata hai, aur server ke log me kuch galat nahi dikhta.

## Kabhi na rukne wala chakkar

Sabse pehle `/coming-soon` khula hona chahiye. Agar wo khud par hi redirect ho, to browser kareeb bees chakkar ke baad haar maan leta hai aur "too many redirects" kehta hai. "Inke alawa sab wahan jao" jaise har rule ki list me "wahan" wali jagah bhi honi chahiye.

## List chhoti aur pakki rakho

Jin galtiyon ki shikayat koi tester nahi karta, wo khule darwaaze hain. `pathname.includes("coming-soon")` ek story ko sirf uske naam ki wajah se andar aane deta hai. Poore `api` ko chhodne wala matcher bahut articles me milta hai, aur yahan wo `/api/stories` ki bina chhapi headlines kisi ko bhi de deta hai. Isliye poora path compare karo, aur folder ke liye aakhri slash ke saath compare karo.

Poora rule `matcher` me bhi likha ja sakta hai, cookie ke liye `missing` ke saath. Tab function sirf redirect karta hai. Matcher fixed text hona chahiye: Next.js use build ke time padhta hai, chalata nahi.

[[code-tabs]]

## Asli projects me

`yes` value wali cookie sirf aam logon ko bahar rakhti hai, attacker ko nahi: use koi bhi haath se likh sakta hai. Teams preview ke liye aksar apni hosting company ka password protection use karti hain. Yahan `307` hi do, `308` kabhi nahi: browser us shift ko yaad rakhta aur site khulne ke baad bhi readers ko `/coming-soon` par bhejta.
