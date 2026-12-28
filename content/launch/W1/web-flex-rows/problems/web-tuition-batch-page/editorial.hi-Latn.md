## Idea

Page aur card ki problem ek hi hai. Dono me kuch hisse ek box me ek ke neeche ek rakhe hain, box un hisson se lamba ho sakta hai, aur aakhri hissa sabse neeche chahiye. Isliye dono ka jawab bhi ek hai: box ko **column** banao, aur khaali jagah ko aakhri hisse ke **upar** jama hone do.

## Kadam-kadam

**1. Page ko kam se kam height do.** Box normally utna hi lamba hota hai jitna uska content, isliye baantne ko khaali jagah hoti hi nahi. `min-height` wo jagah banata hai:

```css
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
```

Iska matlab hai "kam se kam screen jitna". Lambe page par box content ke saath badhta hai, aur footer bhi saath me neeche jaata hai.

**2. Footer ko neeche dhakelo.** Flex column me `auto` margin saari khaali jagah le leta hai:

```css
.foot { margin-top: auto; }
```

Khaali jagah na ho to margin `0` hai, aur footer seedha cards ke baad aata hai.

**3. Card me bhi yahi karo.** Grid ek row ke cards ko pehle se barabar lamba rakhta hai, isliye chhote cards me khaali jagah hai:

```css
.batch { display: flex; flex-direction: column; }
.join { align-self: flex-start; margin-top: auto; }
```

`align-self` isliye chahiye kyunki column apne children ko poori width tak kheenchta hai. `flex-start` button ko uski apni width wapas deta hai.

## Aam galtiyan

- **Footer par `position: absolute; bottom: 0`.** Lambi screen par sahi, par footer ab koi jagah nahi gherta, isliye phone par aakhri card ke oopar chadh jaata hai.
- **`calc(100vh - 156px)`.** Number tab tak sahi hai jab tak koi line wrap nahi hoti. Hisaab browser ko karne do.
- **Notes ki fixed height.** Wo sirf aaj ke text par baithti hai, aur phone par khaali gaddha chhod deti hai.

## Poora solution

[[code-tabs]]
