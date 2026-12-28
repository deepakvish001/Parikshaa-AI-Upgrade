## Idea

Sign in ke is tareeke ko **OAuth code flow** kehte hain. Person apni pehchaan Town ID par saabit karta hai. Browser wahan se sirf ek **code** laata hai: chhota sa text jo ek baar chalta hai, aur app ke secret ke bina kisi kaam ka nahi. Aapka server use badalta hai, server se server.

Ek sawaal bachta hai. Wapas aane wala address koi bhi khol sakta hai, chat me aaye link se bhi. Kaise pata ki yeh sign-in isi browser ne shuru kiya tha? `state` isi ke liye hai.

## Ek-ek kadam

**1. Browser ko jodi ka aadha do.** Random `state` banao. Ek copy Town ID se hokar jaati hai, doosri isi browser ki cookie me rehti hai. Anjaan aadmi pehli ko link me daal sakta hai. Doosri ko wo kisi aur ke browser me nahi daal sakta.

**2. Sabse pehle compare karo.** Code se pehle, aur error se bhi pehle:

```js
if (!expected || state !== expected) // refuse
```

Pehla hissa zaroori hai. Cookie bhi na ho aur `state` bhi na ho, to dono `undefined` hain, aur `undefined === undefined` true hota hai.

**3. Ek hi baar use karo.** Match hote hi cookie hata do.

**4. Phir baaki sab.** Ho sakta hai person ne mana kar diya ho. Ho sakta hai code purana ho. Dono me crash nahi hona chahiye.

**5. Apna khud ka session.** Iske aage Town ID ka koi kaam nahi: cookie aapki, rules aapke.

## Chor kya try karega

Padosi sign in shuru karta hai, aakhri kadam se pehle ruk jaata hai aur wahi address aapko bhej deta hai. Usme code asli hai, aur wo **uska** hai. Uske baad aap jo bhi save karoge, wo uske account me jaayega.

## Aam galtiyan

- **Diye gaye saare states ki ek list server par.** Padosi ka `state` bhi us list me hai. Sawaal yeh nahi ki "hum ise jaante hain kya", balki yeh ki "kya yeh aapka hai".
- **Sabke liye ek hi `state`.** Tab padosi ke paas bhi wahi hai jo aapke paas hai.
- **Is cookie par `SameSite=Strict`.** Browser doosri site se wapas aata hai, tab wo use bhejega hi nahi.
- **Secret address me.** Wo browser ki history aur logs me pahunch jaata hai.

Kaam par log `openid-client` jaisa package use karte hain. Wo **PKCE** jodta hai, ek aur random text jo code ko isi ek sign-in se baandh deta hai. Aaj servers ke liye bhi iski salah di jaati hai. Doosri taraf wapas aane wale address ko registered address se ek-ek letter milaya jaata hai, jaise hamara `town.js` karta hai.

## Poora solution

[[code-tabs]]
