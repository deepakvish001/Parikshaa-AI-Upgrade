## Cookie me kya hota hai

Cookie me sirf session ki id hoti hai, ek aisi value jise koi guess nahi kar sakta. Wo kiski hai, ye server par store me likha hota hai. Agar cookie me email hota, to koi bhi usme `meera@nadipur.example` likhkar Meera ban jaata.

`httpOnly` cookie ko scripts se door rakhta hai, isliye page me ghus aayi script use copy nahi kar sakti. `sameSite: "lax"` ki wajah se browser use kisi doosri site ke form ke saath nahi bhejta.

## redirect ek throw hai

`redirect` ek khaas error throw karke kaam karta hai, jise Next.js pakadta hai. `try` ke andar use pehle tumhara apna `catch` pakad leta hai. Session khul gaya, cookie set ho gayi, phir bhi reporter padhta hai "Something went wrong". Reload karne par desk khul jaata hai, isliye shikayat par yakeen karna mushkil hota hai. Isliye `redirect` ko `try` ke baad call karo.

## Ek hi message

Agar anjaan email ka message alag ho, to koi ajnabi addresses ki list aazma kar jaan lega ki yahan kaun kaam karta hai. `checkPassword` madad karta hai: dono case me `null` deta hai aur dono me barabar time leta hai.

## Sign out server ka kaam hai

Cookie delete karne se sirf ye ek browser bhoolta hai. Id ki copy, kisi shared computer ya log se, tab bhi desk khol degi. `endSession` us id ko har jagah bekaar kar deta hai.

`useActionState` message ko form tak laata hai: action jo return karta hai wahi state ban jaata hai. Form scripts load hone se pehle bhi kaam karta hai.

[[code-tabs]]

## Asli projects me

`secure: true` bhi lagao, aur session ko ek aakhri tareekh do. Bahut si teams Auth.js ya Better Auth jaisi taiyaar library use karti hain, aur wo yahi steps karti hai.
