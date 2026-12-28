## Idea

Token ek hi drawing hai, kai size me. Letters bade hon to jagah, kone aur icon bhi utne hi guna bade hone chahiye. Isliye **ek hi number badalna chahiye, letters ka, aur baaki sab uske peeche chalna chahiye**. Iske liye unit hai `em`.

## Kadam-kadam

**1. Letters bahar dekhte hain.** `font-size` me `1em` parent ka font size hai. Wo element ka apna nahi ho sakta, kyunki use to hum abhi set kar rahe hain:

```css
.token {
  font-size: 0.8em;
}
```

20px ke text me isse 16px milta hai, aur 40px ki heading me 32px.

**2. Baaki sab token ko hi dekhte hain.** Har doosri property me `1em` element ka apna font size hai, kadam 1 ke baad wala:

```css
.token {
  padding: 0.25em 0.75em;
  border-radius: 0.5em;
}
```

16px ke letters ke saath padding 4px aur 12px hai. 48px ke saath 12px aur 36px. Shape wahi hai.

**3. Icon bhi saath aata hai.** `.token-icon` apna font size nahi likhta, isliye use apne token ke letters milte hain. Uska `1.25em` unhi letters ka 1.25 guna hai.

**4. Size wali classes sirf ek baat kehti hain.**

```css
.token-large {
  font-size: 2.4em;
}
```

Padding dobara nahi likhi. Wo ek niyam ki tarah likhi thi, number ki tarah nahi, isliye un sizes par bhi chalti hai jo abhi kisi ne soche nahi, jaise heading me token.

## `em` ya `rem`?

`rem` hamesha page ko dekhta hai. Page ke apne text aur jagah ke liye wo achha hai. `em` paas ke letters ko dekhta hai. Wo un chhote hisson ke liye achha hai jo doosri cheezon ke andar lagte hain: token, button, icon.

## Aam galtiyan

- **Letters `rem` me.** `1rem`, `0.875rem` aur `3rem` is 20px ke text me ekdum sahi lagte hain. Heading me token bade shabdon ke bagal me chhota reh jaata hai.
- **Padding `rem` me.** Number 47 teen guna bada ho jaata hai aur uska box patla hi rehta hai.
- **Har class me phir se px.** Jo teen size likhe unke liye chalta hai, chauthe par toot jaata hai.
- **`em` ke andar `em`.** Font size guna hote jaate hain: token ke andar token ho to 0.8 × 0.8 milega. Letters us hisse ke ek hi element par set karo, andar ke number par bhi nahi.

## Poora solution

[[code-tabs]]
