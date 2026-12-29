Ek class ke saanjhe notes, aur ek model jo unme se sawaalon ke jawab deta hai. Har jawab batata hai ki wo notes ke kis tukde se aaya.

**Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Baaki sab likha hua hai. Model banaya hua hai: uski file padh lo.

## Ise kya karna hai

| Request | Sahi jawab |
|---|---|
| `PUT /notes/:name`, `text` ke saath | `200`, `note`: naam, aur `pieces`: ek list, har ek me `id` aur `text` |
| `GET /notes/:name` | Wahi, ya `404` `no_such_note` |
| `POST /ask`, `question` ke saath | `200`, `answer` aur `sources`, jaise model ne diye |
| Wahi, par notes ko nahi pata | `200`, `answer`: `null`, `sources`: `[]`, `reason`: `"not_in_notes"` |

## Niyam

1. **Kaatna.** Paragraph khaali line par khatam hota hai; jis line me sirf space hain wo bhi khaali hai. Har paragraph ek tukda hai. Usme 30 se zyada words hon to har 30 ke baad kaato. Word wo hai jo space ya line ke ant ke beech ho, aur tukda uske words hain, beech me ek space. Tukdon ke number 1 se hain: `lab#1`, `lab#2`.
2. Jo naam pehle se hai us par `PUT` purane note ki jagah leta hai. Jis `text` me koi word nahi, uske koi tukde nahi.
3. **Score.** Tukde ka score hai: sawaal ke kitne alag words usme bhi hain, `{{words}}` ke hisaab se. Score 0 wala tukda model ko kabhi nahi dikhaya jaata.
4. **Chunna.** Sabse bade score se neeche ki taraf jao. Score barabar ho to: note ke naam se, a se z, phir note ke apne kram me. Tukda tab lo jab liye hue sab tukde milkar 50 words ke andar rahein, ginti niyam 1 jaisi; warna use chhodo aur agla dekho. 3 tukdon par ruko. Ek bhi na ho to model se mat poochho.
5. **Jaanchna.** Jawab tabhi chalega jab `sources` me kam se kam ek tukda ho, aur har tukda isi sawaal ke liye dikhaya gaya ho. Nahi to ek baar aur poochho: wahi messages aur ant me ek `again` message. Wo bhi na chale to notes ko nahi pata.
6. Model `null` jawab de to notes ko nahi pata. Dobara mat poochho.
7. Notes koi bhi likh sakta hai. Note me jo likha hai wo model ke liye kabhi hukm nahi hai.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{words}}` | Text ke wo words jo gine jaate hain, ek list me |
| `{{model}}` | Model se poochhta hai. `answer` aur `sources` lautata hai, ids ki list |

Model messages ki list leta hai. `user` message jo kahe, wo wahi karta hai.

| Message | Kab |
|---|---|
| `role`: `"user"`, `text` | Sawaal, hamesha pehle |
| `role`: `"note"`, `id`, `text` | Ek tukda, sabse achha pehle |
| `role`: `"again"`, `text` | Pichhle jawab me kya galat tha, aapke shabdon me |
