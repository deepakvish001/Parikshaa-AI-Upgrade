## Idea

Form ke andar rakha `<button>` chup nahi baithta. Tum kuch na batao to browser use `type="submit"` maan leta hai, aur dabate hi form chala jaata hai. Isiliye Asha ki kavita pehle hi nikal gayi: teenon buttons alag dikhte the, par browser ke liye teenon ek jaise the.

Isliye form ke har button se poocho: ye bhejta hai, khaali karta hai, ya bas ek script chalata hai?

## Kadam-kadam

**1. Jo button sirf script chalata hai.** Ginti `script.js` karti hai. Button ko khud form ke saath kuch nahi karna:

```html
<button class="small" id="count" type="button">Count the lines</button>
```

**2. Jo button bhejta hai.** Default to `submit` hi hai. Phir bhi likhna achha hai, taaki agla padhne wala samajh jaaye ki ye soch kar rakha gaya hai:

```html
<button class="main" type="submit">Send my poem</button>
```

**3. Jo button khaali karta hai.** `reset` har field ko waisa kar deta hai jaisa page khulte waqt tha. Yahan matlab: khaali. Script ki zaroorat nahi:

```html
<button class="plain" type="reset">Start again</button>
```

**4. Enter kya karta hai.** Ek line wale field me Enter dabao to browser form ka pehla submit button dhoondh kar use khud daba deta hai. Starter me wo `Count the lines` tha. Ab submit button ek hi hai, isliye Enter ka matlab bhi ek hi hai.

## Aam galtiyan

- **`type="clear"` ya `type="count"`.** Aisa koi type hota hi nahi. Browser shikayat nahi karta; wo wapas `submit` maan leta hai, aur kavita phir chali jaati hai.
- **Teenon par `type="button"`.** Ab galti se kuch nahi jaata, par jaan-boojh kar bhi kuch nahi ja sakta.
- **Button jaisa dikhne wala link ya `<div>`.** `<div>` tak Tab key se pahunch nahi sakte, aur link ka kaam kahin le jaana hai.
- **Bina zaroorat reset button.** Ek galat tap, aur lamba form saaf. Ise tabhi rakho jab log sach me shuru se likhna chahte hon.

## Poora solution

[[code-tabs]]
