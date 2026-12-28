## Idea

Server ko aapka password jaanne ki zaroorat hi nahi hai. Use login par bas itna jaanna hai ki aapne **wahi password dobara likha** ya nahi. Isliye wo password se bani ek cheez, yaani hash, rakhta hai aur password bhool jaata hai.

Hash koi secret writing nahi hai. Secret writing ko wapas kholne ki ek key hoti hai; hash ki koi key nahi hoti. Isiliye imaandaar site aapko purana password kabhi nahi bata sakti: wo sirf naya set karne deti hai. Agar koi site mail me aapka password bhej de, to samjho wo use rakhe baithi thi.

## Ek-ek kadam

**1. Sign up.** Hash banao, aur record me sirf wahi rakho:

```js
const owner = { flat, name, hash: await makeHash(password) };
```

`makeHash` thoda waqt leta hai, isliye wo promise deta hai. `await` ke bina aap promise save kar doge, jo file me `{}` ban jaata hai.

Is intezaar ke baad ek baar phir dekho ki flat khaali hai ya nahi. Jab hash ban raha tha, tab koi aur usi flat se sign up kar chuka ho sakta hai.

**2. Login.** Likhe hue password ko hash se seedha compare nahi kar sakte: dono kabhi ek jaisa text nahi hote. `sameAs` se poocho, phir se `await` ke saath. Promise hamesha true gina jaata hai, isliye yahan `await` bhoolne par **har koi** andar aa jaayega.

**3. Bahar kya jaata hai.** Ek chhota function tay karta hai ki duniya kya dekh sakti hai, aur har jawab usi se banta hai:

```js
const shown = ({ flat, name }) => ({ flat, name });
```

Kya bahar ja sakta hai, uska naam likhna zyada safe hai, bajay iske ki kya nahi ja sakta use hatao: agle saal joda gaya naya field tab tak andar rahega jab tak koi use khole nahi.

**4. Log.** Log copy hota hai, search hota hai aur bahut log use padhte hain. Flat print karo, poori body kabhi nahi.

## Aam galtiyan

- **Hash ke saath password bhi rakhna**, "abhi ke liye".
- **Hash ko password maan lena.** Phir jo file churayega wo usi me likhe hash se login kar lega, aur hash ne kisi ko nahi bachaya.
- **Password chhupana par hash bhej dena.** Chor ghar baithe hash par laakhon aam passwords try kar sakta hai.
- **`console.log(req.body)`** jo bug dhoondhte waqt laga tha aur wahin reh gaya.

## Poora solution

[[code-tabs]]
