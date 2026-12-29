## Do sawaal, ek nahi

"Aap kaun ho?" ka jawab is code se pehle hi mil chuka tha. "Kya ye aapka hai?" lagbhag poocha hi nahi gaya. Log in dono ko aksar ek maan lete hain, aur asli APIs me ye sabse aam chhed me se ek hai: login chalta hai, isliye sab safe lagta hai, aur jiske paas bhi login hai wo koi bhi row uske number se padh leta hai.

## Ek hi jagah jo haan ya na kahe

Aap wahi address theek kar sakte the jo Riya ne use kiya. Par result tak teen raaste hain: list, address, aur badalna. Niyam ek chhote function me rakho, *kya ye insaan ye result dekh sakta hai*, aur har raasta usi se guzre. Tab padhne ki ek jagah hai, test karne ki ek, aur koi raasta chhoota nahi.

Purani list batati hai kyun. Student ke liye niyam usme tha, par address ka filter uski jagah le leta tha: `?student=aman` aur niyam gayab. Isliye pehle wo rakho jo insaan dekh sakta hai, uske baad hi wo jo usne maanga. Tab filter list ko sirf chhota kar sakta hai.

## Jawab kya-kya bata deta hai

Dost ke result par `403` kehta hai: wo hai. Do row ke saath `total` 7 kehta hai: paanch aur chhupe hain. Jo field screen nahi dikhati wo bhi jawab me hai, jo dekhe uske liye. Isliye jo dekhna mana hai wo bilkul waisa dikhe jaisa wo ho hi nahi, total wahi gine jo list me hai, aur student ko naam likhe field milein. Jo bahar jaana hai uske naam likhna, jo nahi jaana chahiye use hatane se zyada safe hai: agle saal koi naya field jode to wo andar hi rehta hai jab tak wo khud tay na kare.

## Badlaav naamon ki ek list hai

Body bahar se aati hai. Use jaisa hai waisa result par rakh doge to teacher result nikaal sakta hai, aur staff ka koi bhi result kisi aur student ke naam kar sakta hai. Har role kya badal sakta hai iski table rakho, aur kuch bhi badalne se pehle har naam usse milao. Galat naam chup-chaap mat giraao: teacher ko `200` dikhega aur wo maan lega ki result nikal gaya.

## Jab ye badhega

Database me yahi niyam query me hona chahiye, taaki chhupi rows wahan se nikle hi nahi. Kai database ise khud rakh sakte hain, har row ke niyam ki tarah. Tab jaldi me likhi query bhi wo nahi dikhati jo use nahi dikhana chahiye.
