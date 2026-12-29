**`tickets.jsx` me Meena ka ticket theek karo, jo do nahi hain unhe jodo, aur total theek karo.** Isme raat ki bus ke tickets hain; Meena ko abhi ₹45025 dene pad rahe hain aur bin maanga blanket mil raha hai. Components `Ticket` aur `Total` diye hue hain; tumhe bas props dene hain.

Prop kaise likha hai, isi se tay hota hai ki kya pahunchega:

- text quotes me hota hai: `berth="L2"`
- number braces me hota hai: `fare={620}`. Quotes me wo text ban jaata, aur text plus 25 bas jud kar chipak jaata hai.
- true ya false bhi braces me hota hai: `blanket={true}`, `blanket={false}`. Akela naam, `blanket`, matlab true. Chhoda hua prop true nahi hota.

Chaar tickets, isi order me:

- Meena, berth `L2`, fare 450, blanket nahi
- Farhan, berth `U5`, fare 620, blanket ke saath (ye sahi hai)
- Kavya, berth `L7`, fare 380, blanket nahi
- Joseph, berth `U1`, fare 540, blanket ke saath

`Total` sabse aakhir me aata hai. Wo do numbers leta hai: `tickets` 4 hai, aur `fares` chaaron fares ka jod hai, 1990.

**Example.** `Ticket` ₹25 booking fee jodta hai, isliye Meena ke ticket par `₹475` hona chahiye, `Blanket` ke nishaan ke bina. Total me `₹2090` hona chahiye.
