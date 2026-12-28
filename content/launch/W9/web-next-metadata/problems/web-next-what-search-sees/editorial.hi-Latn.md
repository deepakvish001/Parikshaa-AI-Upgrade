## Teen alag sandesh

Sunne me ek jaise lagte hain, par alag baat kehte hain:

- **Sitemap** kehta hai "ye pages hain". Jin pages tak kam links jaate hain, unhe dhoondhne me ye search ki madad karta hai. Ye kuch mana nahi karta.
- **robots.txt** kehta hai "in addresses ko mat kholo". Baat kholne ki hai, list me rakhne ki nahi.
- Page par **noindex** kehta hai "mujhe padh sakte ho, par list me mat rakho".

Isliye aakhri do ek hi page par saath nahi hone chahiye. `/thanks` robots.txt me mana hota, to search use khol nahi paata aur `noindex` kabhi nahi padhta. Address phir bhi bina text ke list me aa sakta tha, kyunki doosri sites usse link karti hain.

## Files jo functions hain

`app/sitemap.ts` aur `app/robots.ts` objects lautate hain, aur Next.js `/sitemap.xml` aur `/robots.txt` likhta hai. Sitemap wahi `listCamps()` padhta hai jo pages padhte hain, isliye naya camp dono me aata hai. Filter bhi wahi rule se karo: `404` dene wale page ka link sitemap par bharosa kam karta hai. Usme addresses poore hote hain, `https://` aur site ke naam ke saath.

[[code-tabs]]

## Ye taala nahi hai

robots.txt ek guzarish hai, aur use koi bhi padh sakta hai. Jigyasu insaan ko to ye bata bhi deta hai ki `/desk/` hai. Jo private hai use sign-in chahiye; ye files sirf imaandaar search engines ko sahi raasta dikhati hain.
