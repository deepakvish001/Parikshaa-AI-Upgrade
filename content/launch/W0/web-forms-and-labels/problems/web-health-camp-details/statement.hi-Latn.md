**`index.html` me har field ko wo `type` do jo us par sahi baithta hai.** Abhi har field `type="text"` hai, isliye phone date ke liye bhi letters wala keyboard kholta hai.

Inme se har ek ko ek baar lagao: `date`, `email`, `file`, `number`, `search`, `tel`, `text`.

| Label | Field ko kya karna hai |
|---|---|
| `Full name` | koi bhi shabd leta hai; ye pehle se sahi hai |
| `Age` | aisa number jise ek-ek karke badha-ghata sakein |
| `Mobile number` | dial wale buttons kholta hai; isse ginti nahi hoti, aur aage ka `0` bana rehta hai |
| `Email` | `@` wala keyboard kholta hai; `@` chhoot jaaye to browser dobara poochta hai |
| `Find your village` | kuch dhoondhne ka box hai |
| `Day of your visit` | calendar se din chunne deta hai |
| `Old report` | phone me rakhi photo ya PDF chunne deta hai |

Niyam:

- Sirf `type` badlo. Labels, har field ki `id` aur `name`, aur order waise hi rahenge.
- `style.css` aur `camp.svg` tayyar hain.

Example: `Day of your visit` par ek chhota calendar khulta hai, isliye kisi ko poochna nahi padta ki `02/03` ka matlab March hai ya February.
