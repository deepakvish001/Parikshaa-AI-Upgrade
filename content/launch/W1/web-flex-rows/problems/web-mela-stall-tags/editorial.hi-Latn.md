## Idea

Tum pehle se nahi jaan sakte ki row kahan bhar jaayegi. Ye screen, shabdon aur font par hai. Isliye rows ki planning mat karo. Browser ko ijazat do ki agla tag na aaye to wo nayi row shuru kare.

## Kadam-kadam

**1. Aisi row jo toot sake.**

```css
.tags {
  display: flex;
  flex-wrap: wrap;
}
```

Flex row apne aap **ek** hi row rehti hai, chahe kuch bhi ho. Tags tab tak dabte hain jab tak unke shabd tootne na lagein. `flex-wrap: wrap` ise badalta hai: jo tag nahi aata wo apni width rakhta hai aur neeche nayi row me chala jaata hai. Isiliye shabd bhi ek line me rehte hain.

**2. Do alag jagah.** Kai rows hon to ek jagah aar-paar hoti hai aur ek upar-neeche. `gap` dono leta hai, pehle rows ki:

```css
.tags {
  gap: 8px 12px;
}
```

Ise aise padho: "rows ke beech 8px, ek row ke tags ke beech 12px". Ye sirf cheezon ke beech hota hai, isliye kinaron par kuch nahi bachta.

**3. Tags ko mat chhedo.** Flex items tab tak nahi badhte jab tak tum na kaho. `UPI` chhota rehta hai, aur yahi sahi hai: tag ki width batati hai ki usme kitna likha hai.

## Aam galtiyan

- **`flex-wrap` nahi.** Laptop par sab theek lagta hai. Phone par har tag shabdon ka chhota tower ban jaata hai.
- **`gap: 12px 8px`.** Order hai row gap, phir column gap.
- **Tags par `flex: 1`.** Tab aakhri row me ek tag card jitna lamba ho jaata hai.
- **`gap` ki jagah margins.** `margin: 0 12px 8px 0` aakhri row ke neeche bhi 8px daalta hai, aur card neeche se bhaari lagta hai.

## Poora solution

[[code-tabs]]
