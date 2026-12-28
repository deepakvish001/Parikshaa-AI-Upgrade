## Pehle do box banao

Code se pehle strong candidate screen ka chitra banata hai aur har hisse se ek sawaal poochta hai: address badalne par kise zinda rehna hai? List ko: type kiya hua text, scroll ki jagah. Letter ko nahi. Ye bol kar batao, kyunki files isi se tay hoti hain.

- Layout apni jagah rehta hai jab sirf uske neeche ka hissa badalta hai. Isliye list `app/letters/layout.tsx` me jaati hai.
- Page wo hai jo badalta hai: ek hint, ya ek letter.

Agar har page apni list draw kare, to pehle screen waisi hi dikhti hai. Phir koi `savita` type karta hai, letter kholta hai, aur field khaali hai.

Yahan ek achha sawaal hai: "Kya type kiya hua text address me hona chahiye?" Yahan desk kehta hai nahi. Haan hota, to saare links ko use saath le jaana padta.

## Mark

Server wala layout ek letter se doosre tak dobara draw nahi hota, aur use neeche ke page ka id kabhi nahi milta. Agla khayal hota hai ki dabaya hua link yaad rakh lo. Ye tab tak chalta hai jab tak koi **Back** na dabaye, ya kisi message se address na khole. Jawab address ko pehle se pata hai, isliye list use `useParams` se padhti hai (ya `useSelectedLayoutSegment` se). Jo padh sakte ho use store mat karo.

## Anjaan letter

`notFound()` status 404 deta hai aur sabse paas wali `not-found.tsx` dhoondhta hai. Letter ke folder me ho to wo file layout ke andar draw hoti hai, isliye list rehti hai. Sirf site ke paas aisi file ho to poora desk gayab ho jaata hai. Jo page bas "No such letter" likh de, wo bhi sahi dikhta hai, par 200 jawab deta hai, aur search engines us mare hue address ko rakhe rehte hain.

## Focus

`<Link>` par click ke baad focus link par hi rehta hai. Jo page dekh sakta hai use naya letter dikh jaata hai; screen reader kuch nahi bolta. Heading aate hi focus leti hai. Use `tabIndex={-1}` chahiye: script use focus de sakti hai, Tab key aage nikal jaati hai. Sirf keyboard se test karo.

## Phone

CSS se chhupao, address aur width ke hisaab se. Agar list ko page se hata doge to uska state bhi jaayega, aur `All letters` khaali field wapas laayega. `display: none` list ko screen reader se bhi chhupata hai, jo yahan sahi hai. `<h1>` ko dono box ke bahar rakho, taaki koi page uske bina na ho.

[[code-tabs]]

## Aage kya

Interviewer ko batao ki tumne kya chhoda. List ko sirf id, title aur writer milte hain: client component ke props browser ko bheje jaate hain, aur 5,000 letters ho to texts bahut bhaari honge. Tab search server par honi chahiye. Hamare solution me heading tab bhi focus leti hai jab letter apne address se khule; wahan focus ko chhod bhi sakte hain. Time aur ho to: ek test jo letter khole, wapas jaaye aur field dekhe.
