Padosi lake ki safai ke liye hours pledge karte hain. Abhi pledge answer ke baad hi dikhta hai, aur fail hua pledge kho jaata hai. **`pledge-page.tsx` badlo.** Labels, classes `pledge`, `who` aur `hours`, aur id `total` waise hi rakho.

- **Turant.** **Pledge** dabane par pledge list ke end me aata hai aur dono fields khaali ho jaate hain. Answer aane tak row par class `sending` bhi hoti hai aur text `being sent`.
- **Total** sirf save hue pledges ginta hai: `Total: 6 hours`.
- **Save hua.** Class aur text hat jaate hain. Rows hamesha pledge karne ke order me rehti hain, answers ke order me nahi.
- **Fail hua.** Row list se hat jaati hai, aur `role="alert"` wala element kehta hai `Farida's pledge was not saved.`
  - Agar **dono** fields khaali hain, to naam aur hours unme wapas aate hain.
  - Agar nahi, to fields waise hi rehte hain, aur message me button **Send again** hota hai: wo pledge ko naye ki tarah bhejta hai aur message hat jaata hai.
- **Pledge** bina button wale purane messages hata deta hai.
- Kai pledges raaste me ho sakte hain. Har answer aate hi dikhta hai aur sirf apne pledge ko badalta hai, chahe do naam ek jaise hon.

Type error ke saath Submit pass nahi hota.

**Example.** Farida `3` pledge karti hain: row aa jaati hai, total ab bhi `6 hours` hai. Save karo: `Total: 9 hours`.
