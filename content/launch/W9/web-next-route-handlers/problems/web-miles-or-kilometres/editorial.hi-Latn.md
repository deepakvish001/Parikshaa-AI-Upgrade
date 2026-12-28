## Request, kahin se bhi

`unitForVisitor()` ko koi argument nahi milta, phir bhi wo jaanta hai ki kaun pooch raha hai. `next/headers` ke `cookies()` aur `headers()` wahi request dete hain jiska jawab is pal ban raha hai. Isliye ek hi function page ke bhi kaam aata hai aur handler ke bhi, aur dono hamesha ek baat kehte hain. Version 15 se dono promise dete hain, isliye unka await hota hai.

Iska ek daam hai: jo page request padhta hai wo site build hote waqt draw nahi ho sakta. Next.js ye dekh leta hai aur har visitor ke liye page draw karta hai.

## Kis par bharosa

Cookie bahar se aati hai, body ki tarah. Koi bhi usme `unit=parsec` likh sakta hai. `isUnit` do hi shabd andar aane deta hai, aur wahi test `PUT` ki body ke liye bhi chalta hai.

Insaan ka apna chunaav uski bhasha se lagaye andaaze se bada hai. Aur bhasha ek list hai, insaan ki pasand ke order me: `en-IN,en-US;q=0.8` India ke kisi insaan se aata hai, jiske liye American English doosri pasand hai.

## Cookie likhna

Teen shabd cookie ko kaam ka banate hain:

- `path: "/"`: iske bina browser cookie sirf `/api` ke neeche ke addresses ko bhejta hai, aur page use kabhi nahi dekhta. `cookies().set` ye khud laga deta hai; haath se likha header nahi.
- `maxAge`: iske bina browser band hote hi cookie chali jaati hai.
- `httpOnly`: page ke scripts use padh nahi sakte. Wahan kisi ko zaroorat bhi nahi.

Ise sirf handler, action ya proxy likh sakta hai. Page draw hote waqt der ho chuki hoti hai, kyunki headers shayad nikal chuke hon.

## Handler ya action?

Page ke buttons server action use karte hain, ghadi handler. Dono wahi cookie likhte hain. Kaise chunein:

- **Action** us kaam ke liye jo tumhare apne pages karte hain: form, button. Na koi address sochna padta hai, na JSON jaanchna, aur jawab ke saath page phir draw ho jaata hai.
- **Handler** jab bulane wala tumhara page nahi: ghadi, phone app, kisi aur company ka server. Files ke liye aur har us cheez ke liye bhi yahi raasta hai jise theek ek status chahiye.

Jo handler sirf tumhara apna form use karta hai wo aksar bekaar ki mehnat hai. Aur jis action ko ghadi bulaye wo chalega hi nahi, kyunki uska address har build ke saath badalta hai.

[[code-tabs]]
