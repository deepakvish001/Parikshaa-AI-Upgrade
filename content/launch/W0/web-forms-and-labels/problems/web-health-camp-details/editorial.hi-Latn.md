## Idea

Har `<input>` ek jaisa nahi hota. Uska `type` browser ko batata hai ki kaisa jawab aane wala hai, aur browser usi hisaab se sahi cheez saamne rakhta hai: keyboard, calendar, ya file chunne ki screen. Tum ek shabd likhte ho, aur phone wale ke kitne hi taps bach jaate hain.

## Kadam-kadam

**1. Pehle socho ki jawab kya hai.** Koi din? Koi file? `@` wala address? Task ki table zaroorat batati hai, aur har zaroorat ka apna shabd hai:

```html
<input type="email" id="mail" name="mail">
<input type="date" id="visit" name="visit">
<input type="file" id="report" name="report">
```

`email` ek kaam aur karta hai: form bhejte waqt browser `asha.gmail.com` jaise jawab ko rok deta hai aur batata hai ki kya chhoota hai.

**2. Gaon dhoondhna.** `type="search"` text field jaisa hi chalta hai, par browser aur screen reader ko batata hai ki yahan kuch dhoondha jaata hai. Kai browsers ek chhota cross bhi dikhate hain jo box khaali kar deta hai.

**3. Age aur mobile number ek jaise nahi hain.** Dono me digits hain, to fark kya hai? Khud se poocho: "Isme 1 jodne ka koi matlab hai?"

```html
<input type="number" id="age" name="age">
<input type="tel" id="mobile" name="mobile">
```

Ek saal bada hona samajh aata hai. Mobile number me 1 jodo to wo kisi aur ka number hai. `number` chhote arrows dikha sakta hai, aur jo code jawab ko number maan kar padhta hai wo `09876` ko `9876` bana deta hai. `tel` digits ko waise hi rakhta hai jaise likhe gaye, aur phone uske liye dial wale buttons kholte hain.

**4. Naam ko waise hi rehne do.** Naam me space, dot aur koi bhi akshar ho sakta hai, isliye `text` hi sahi hai.

## Aam galtiyan

- **Digits dikhe aur `number` laga diya.** Phone number, PIN code aur roll number ginti ke liye nahi hote.
- **Text field par `dd/mm/yyyy` jaisa `placeholder`.** Wo sirf guzaarish hai; log phir bhi `5 Jan` likh dete hain.
- **Tag dobara likhte waqt `name` kho dena.** Page par field chalta rehta hai, par uska jawab bheja nahi jaata.
- **Sirf `type` par bharosa karna.** Server ko jo mile, use wahan bhi check karna zaroori hai.

## Poora solution

[[code-tabs]]
