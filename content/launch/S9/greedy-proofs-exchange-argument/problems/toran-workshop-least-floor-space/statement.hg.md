Ek cheez ke `n` parts hain jo ek tree banate hain. Part `1` poori cheez hai. Baaki har part `i` seedha part `p`, apne parent, me lagta hai.

Kisi part ko banane ke liye **usme lagne wale saare parts bane hue floor par rakhe hone chahiye**. Phir naya part unke bagal me joda jaata hai aur use `s` square feet chahiye. Ban jaane par child parts usme lag chuke hote hain, aur floor par sirf naya part rehta hai. Bina children wale part ko sirf apne `s` square feet chahiye.

Ek time par ek hi kaam hota hai: **kisi part aur uske neeche ka kaam shuru kiya to use poora karke hi sibling shuru karo.** Siblings ka order tum chunte ho.

**Wo sabse chhota floor area batao jo poore kaam ke liye kaafi ho:** sabse achhe order me kisi bhi moment par use hone wala sabse bada area.

Function `leastFloor(parent, s)` likho (Python aur C me: `least_floor`).
