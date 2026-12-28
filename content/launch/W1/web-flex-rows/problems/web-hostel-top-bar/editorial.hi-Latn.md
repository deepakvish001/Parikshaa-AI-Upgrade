## Idea

Flex row me kuch khaali jagah hoti hai, aur sawaal hai ki wo kise mile. `justify-content` use **saare** children me baantta hai. Yahan saari jagah ek hi jagah chahiye: theek `Log out` ke pehle. `auto` margin yahi karta hai. Wo kehta hai "jo bacha hai mujhe de do".

## Kadam-kadam

**1. Row.** Pehle sab kuch left me, ek level par laao:

```css
.bar {
  display: flex;
  align-items: center;
  gap: 12px;
}
```

Flex row ke children apne aap left se shuru hote hain. Khaali jagah abhi `Log out` ke baad hai.

**2. Khaali jagah ko hatao.**

```css
.logout {
  margin-left: auto;
}
```

Button ke left ka margin saari khaali jagah le leta hai, isliye button right end tak dhakel diya jaata hai. Chhote phone par kam jagah bachti hai, to margin bhi chhota hota hai. Wo kabhi negative nahi hota.

**3. Dono bars kyun chalte hain.** Rule button ko uski class se pehchanta hai. Use nahi pata ki uske pehle kitne links hain, ya kitne chaude hain. Agle saal chautha link aaye to naya CSS nahi chahiye.

## Aam galtiyan

- **`justify-content: space-between`.** Do children me chalta hai. Paanch me links poore bar par phail jaate hain.
- **Auto margin brand par.** Tab khaali jagah brand ke baad hoti hai, aur links bhi right chale jaate hain. Use wahin lagao jahan khaali hissa chahiye.
- **Ginti: `:nth-child(5)`.** Ek bar me sahi, doosre me galat.
- **Aakhri link par `flex: 1`.** Dikhta sahi hai, par ab link khaali hisse ko dhak leta hai, aur wahan click karne se wo khul jaata hai.

## Poora solution

[[code-tabs]]
