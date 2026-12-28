## Idea

Function ek hi value return kar sakta hai, aur component ek function hai. Isliye uske JSX me sabse bahar ek hi tag chahiye, uska root. Aksar `<div>` ya `<section>` se kaam chal jaata hai. Yahan wo nuksaan karta hai, kyunki `display: grid` wale `<dl>` ke columns sirf use milte hain jo **seedha** uske andar ho. Aisi jagah ke liye fragment hai: ek root jo page par koi nishaan nahi chhodta.

## Kadam dar kadam

**1. Dekho ki card kyun tootta hai.** Starter se browser ko ye milta hai:

```html
<dl>
  <dt>Rooms</dt> <dd>...</dd>
  <div> <dt>Check-in</dt> <dd>...</dd> </div>
  <dt>Nearest bus stand</dt> <dd>...</dd>
</dl>
```

`<div>` ek jagah leta hai, pehle column me. Agla label doosre column me khisak jaata hai, aur uske baad ki har line bigad jaati hai.

**2. Div ki jagah fragment lagao.**

```jsx
<>
  <dt>Check-in</dt>
  <dd>From 12 noon</dd>
</>
```

Ab dono tags seedha `<dl>` ke andar hain, jaise wahin likhe gaye hon.

**3. Baaki do jaankari** usi fragment ke andar jodo. Usme jitne chaho utne tags aa sakte hain.

## Aam galtiyan

- **Jaankari ke bahar `<div>`.** Saare texts hain, par wo ek hi column me ek ke neeche ek khade hain.
- **Apne do columns wala `<div>`.** Ye lagbhag sahi dikhta hai. Par uske columns uske apne labels jitne chaude hain, aur bahar ka `Nearest bus stand` zyada lamba hai, isliye texts ek kinaare se shuru nahi hote.
- **Ek aur `<dl>`.** Wo bhi bahar ka ek dabba hi hai, aur ek hi column me ja baithta hai.
- **Saare labels ek `<dt>` me.** Tab teen nahi, ek hi line banti hai, aur koi nahi bata sakta ki kaunsa samay kis label ka hai.

Fragment hamesha `<div>` se behtar nahi hota. Jab hisson ko ek dabba chahiye, rang ya border ke liye, tab asli tag lo.

## Poora solution

[[code-tabs]]
