## Address ke andar address

`next` khud ek address hai jisme `?` aur `&` hain. Jaisa hai waisa hi daalo, to `/sign-in?next=/archive/ghat?year=1998&page=2` me do parameters hote hain: `next`, jo `&` se pehle ruk jaata hai, aur `page`. Reader page 1 par wapas aata hai. `encodeURIComponent` poore address ko ek value bana deta hai.

Next.js me page ko `params` aur `searchParams` milte hain, apna address nahi, isliye hum use dobara jodte hain. Likhne ka kaam `URLSearchParams` karta hai.

## Link jo hamara naam udhaar leta hai

`next=` ke baad ka hissa wahi likhta hai jisne link banaya. `/sign-in?next=https://other.example` me reader hamari site dekhta hai, hamari site par sign in karta hai, aur phir uski ek nakal par khada hota hai jo kehti hai "wrong password, try again". Ise open redirect kehte hain.

## Pehle letters dekhna kaafi kyun nahi

`//other.example` slash se shuru hota hai, aur browser ke liye wo doosri site hai. Isliye log `//` mana kar dete hain. Lekin browser `\` ko `/` padhta hai, aur tab aur line break padhne se pehle hi phenk deta hai. `/\other.example`, aur slash, tab, slash, dono doosri site par pahunchte hain.

Isliye faisla usi tarah padhne wale ko karne do: `URL.parse`, jisme base hamari site ho. Origin ab bhi hamara ho, to path, query aur `#` ke baad ka hissa lo. Ek baar aur dekhna padta hai: `/.//other.example` ka origin hamara hai, par saaf hone ke baad uska path `//other.example` hai.

[[code-tabs]]

## Do darwaaze, ek rule

`/sign-in` se nikalne ka ek raasta action hai, aur doosra wo redirect jo pehle se signed in reader ke liye hai. Doosra aasani se bhool jaata hai, aur hamla karne wale ke liye wahi behtar hai: usme kuch type hi nahi karna padta. Dono `placeToGo` se poochte hain.

Kaam par bahut si teams un paths ki chhoti list rakhti hain jo sign in ke baad aa sakte hain. Sign in wali libraries me aisi setting hoti hai; dekho ki wo kya allow karti hai.
