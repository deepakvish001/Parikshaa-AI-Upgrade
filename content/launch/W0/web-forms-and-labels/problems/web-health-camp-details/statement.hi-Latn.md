Rampur me free health camp lag raha hai, aur log ye form apne phone par bharte hain. Har field `type="text"` hai, isliye har field par wahi letters wala keyboard khulta hai, date ke liye bhi. **`index.html` me har field ko wo `type` do jo us par sahi baithta hai.**

Inme se har ek ko ek baar lagao: `date`, `email`, `file`, `number`, `search`, `tel`, `text`.

| Label | Field ko kya karna hai |
|---|---|
| `Full name` | koi bhi shabd leta hai; ye pehle se sahi hai |
| `Age` | aisa number leta hai jise ek-ek karke badha ya ghata sakein |
| `Mobile number` | phone ke dial wale buttons kholta hai; in digits ka hisaab nahi hota, aur aage ka `0` bana rehta hai |
| `Email` | `@` wala keyboard kholta hai; `@` chhoot jaaye to browser dobara poochta hai |
| `Find your village` | kuch dhoondhne ka box hai |
| `Day of your visit` | calendar se din chunne deta hai |
| `Old report` | phone me rakhi photo ya PDF chunne deta hai |

Niyam:

- Sirf `type` badlo. Labels, har field ki `id` aur `name`, aur order waise hi rahenge.
- `style.css` aur `camp.svg` taiyaar hain.

Example: `Day of your visit` par ek chhota calendar khulta hai, isliye kisi ko poochna nahi padta ki `02/03` ka matlab March hai ya February.
