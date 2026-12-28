Kaveri mess ke cook ne Sunday ka rangeen menu paint kiya, aur use koi padh nahi pa raha. Paint kiye hue backgrounds sookh chuke hain aur waise hi rahenge. **`style.css` me har hisse ko aisa text colour do jo padha ja sake.** Sirf neeche ke aath paints use karo, bilkul inhi codes ke saath.

| Paint | Code | Paint | Code |
|---|---|---|---|
| Cream | `#fff8ec` | Mint | `#124f37` |
| Turmeric | `#f2b632` | Tea | `#7f5034` |
| Cashew | `#e6d3b1` | Jamun | `#46203f` |
| Chilli | `#b02a20` | Tamarind | `#2b1a12` |

Contrast ek number hai: 1 (text aur background ek jaise) se 21 (white par black) tak.

- Bade `.title` ko apne background par kam se kam 3 chahiye.
- Baaki saara text chhota hai aur use kam se kam 4.5 chahiye: `.date`, `.breakfast`, `.lunch`, `.dinner`, `.price` aur `.notice`.
- Meal ka har shabd padha jaaye, uski heading aur timing bhi. `.price` tags ka apna halka background hai, teenon meals me.
- `base.css` ke backgrounds nahi badalte.

Aksar ek se zyada paints sahi hote hain; jo pasand ho wo lo. Menu ke paas laga contrast meter tumhare colours naapta hai.

Example: orange `.notice` par Cream 2.3 deta hai, yaani bahut kamzor. Wahan Tamarind 6.6 deta hai aur theek hai.
