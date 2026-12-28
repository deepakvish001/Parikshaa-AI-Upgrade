## Kaatne se pehle dekho

Strong candidate do cheezon se shuru karta hai: page ka source, aur `/api/front` ka jawab. Pehla khaali hai, doosre me phone numbers hain. Ab dono dikkatein saabit ho gayi, aur end me apna kaam inhi se check kar sakte ho.

Phir page ke har hisse se ek sawaal poocho: kya ise browser chahiye? Jawab bolkar batao.

| Hissa | Browser? |
|---|---|
| Stories padhna, text set karna | Nahi |
| Heading, titles, ward aur time | Nahi |
| Chuna hua ward, text ka size | Haan, ye state hain |

To sirf ek chhota hissa client component rehta hai. Baaki server par jaata hai.

## Data ke badle bane-banaye hisse

Aam pehla kadam ye hai: `"use client"` ko story list me le jaao aur use stories de do. HTML turant bhar jaata hai, aur interviewer poochta hai: props me kya hai? Client component ko jo bhi milta hai, wo React ke liye page me likha jaata hai. Poori story do, to numbers phir se source me hain.

`phone` nikaalne se ye theek ho jaata hai. Par list ab bhi `setText` import karti hai, isliye typesetter har phone tak jaata hai. Behtar cut: page har `<article>` server par draw karta hai aur use bane-banaye element ki tarah deta hai, saath me uska `ward`. Client component apne props ya `children` me server ke hisse rakh sakta hai. Wo tay karta hai ki kaunse dikhane hain, aur use kabhi pata nahi chalta ki wo kaise bane.

`lib/stories.ts` ko browser wale hisse me import nahi karna hai, wards ki list ke liye bhi nahi. Asli projects me uske upar ek line, `import "server-only"`, build ko fail kar deti hai jab koi aisa kare. Type import kar sakte ho: types build me gayab ho jaate hain.

## Bhoola hua darwaaza

Is badlav ke baad page `/api/front` ko call nahi karta, aur use bhoolna aasan hai. Par address public hai. Jo fields baahar jaate hain, unhe ek ek karke likho. Sirf galat field hataana aaj chalta hai, aur kal koi naya secret field jode to wo leak ho jaata hai.

[[code-tabs]]

## Kya check karna hai, aur aage kya

Page ke source me `90000` dhoondho. **Large text** dabao, phir ward badlo: size wahi rehna chahiye. Ward agar aisa link ho jo page dobara load kare, to ye state kho jaati hai. Router se ward ko address me rakhna bhi achha jawab hai, aur tab reader use share kar sakta hai.

Time aur ho to: slow phone par pehle aur baad me naapo, taaki fayda dikha sako; har story ko apna page do; tay karo ki front page kitni baar naya draw ho, kyunki ab wo build ke time banta hai. Subah ki news ke liye build sahi jagah nahi: `revalidate`, ya har save ke baad ek call, sabse pehle aayega.
