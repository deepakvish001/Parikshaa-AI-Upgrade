## Idea

Ise bahar se andar ki taraf banao. Har box ek sawaal ka jawab deta hai: **khaali jagah kise milegi, aur apne content se chhota kaun ho sakta hai?** Chat window me dono ka jawab messages ki list hai. Baaki sab apna size rakhte hain.

## Kadam-kadam

**1. Window.** Pakki height (kam se kam wali nahi) aur ek column. Jo bacha wo `.talk` leta hai:

```css
.chat { display: flex; flex-direction: column; height: 100dvh; }
.talk { display: flex; flex: 1; flex-direction: column; min-height: 0; }
```

`min-height: 0` wahi line hai jo log bhoolte hain. Flex item apne content se chhota hone se mana karta hai, isliye iske bina `.talk` saare messages jitna lamba rehta hai aur composer ko screen se bahar dhakel deta hai.

**2. List scroll hoti hai.** Ab uski ek had hai, isliye `overflow-y` ke paas kaam hai:

```css
.messages { display: flex; flex: 1; flex-direction: column; overflow-y: auto; }
.day { position: sticky; top: 8px; }
```

Sticky box apne sabse paas wale scroll hone wale box me chipakta hai. Ab wo list hai, page nahi.

**3. Messages.** `align-self` side chunta hai aur stretch bhi rokta hai, isliye bubble apne words jitna chauda hai. `max-width: 80%` had lagata hai, aur `overflow-wrap: anywhere` lambe link ko tootne deta hai.

**4. Composer.** Field par `flex: 1`, buttons par `flex: none`, aur `align-items: flex-end`, taaki field badhe to buttons neeche hi rahein.

## Aam galtiyan

- **List ke liye `calc(100dvh - 173px)`.** Field ek line badhne tak hi sahi hai. Phir composer screen se bahar khisak jaata hai.
- **`align-items: center`.** Ek line ke text par bilkul sahi dikhta hai. Teen lines type karo, galti dikh jaayegi.
- **Sirf chhote words par test karna.** Asli chat me links hote hain.

## Poora solution

[[code-tabs]]
