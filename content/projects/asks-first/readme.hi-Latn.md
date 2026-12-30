Ek housing society ke office ka agent. Wo akela kaam karta hai jab tak use kuch khatarnak nahi karna. Tab wo insaan ka intezaar karta hai.

**Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Baaki sab likha hua hai. Model banaya hua hai: uski file padh lo.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /tasks`, `text` ke saath | `200` aur task, jaise hi wo ho jaye ya insaan ke liye ruke | |
| `GET /tasks/:id` | `200` aur task | `404` `no_such_task` |
| `POST /approvals/:id`, `answer`, `by` ke saath | `200` aur task, jaise hi wo ho jaye ya phir ruke | `400` `yes_or_no`, `404` `no_such_approval`, `409` `already_answered`, `410` `too_late` |

Task me `task` (uski id, ek number), `state`, `answer` (hone tak `null`) aur `approvals` hote hain, sabse purana pehle:

| Field | |
|---|---|
| `id`, `tool`, `args` | Ek number, aur theek wahi jo model karna chahta hai |
| `until` | Kab khatam hota hai, milliseconds me: maange jaane ke 30 minute baad |
| `state` | `"open"`, `"yes"`, `"no"` ya `"ended"` |
| `by` | Kisne jawab diya, warna `null` |

Task ka `state` hai `"done"`, `"waiting"`, `"ended"` jab uska aakhri approval khatam ho gaya, ya `"working"` jab kuch chal raha ho.

## Niyam

1. Jo tool `danger` nahi wo turant chalta hai. Jo `danger` hai wo tab tak nahi chalta jab tak insaan isi ek call ko haan na kahe. Agli khatarnak call ko apni haan chahiye.
2. Haan ke baad tool unhi arguments ke saath chalta hai jo dikhaye gaye, aur model uske result se aage badhta hai.
3. Na ke baad tool nahi chalta. Model ko result `error`: `"refused"` milta hai aur wo aage badhta hai.
4. Approval ka jawab ek hi baar hota hai. Ek pal me dabane wale do logon me ek ko `200` milta hai, doosre ko `409`. Tool zyada se zyada ek baar chalta hai.
5. Theek 30 minute purana hote hi khula approval khatam hai: `too_late`. Jiska jawab samay par aaya wo `already_answered` hi rehta hai.
6. `"yes"` aur `"no"` ke alawa koi bhi `answer` `yes_or_no` hai, aur approval khula rehta hai.
7. Tool error throw kar sakta hai. Tab result hai `error`: `"tool_failed"`, aur wo dobara nahi chalta.
8. Ye sab restart ke baad bhi waisa hi hai.
9. Model, chitthi ya task approval ke baare me jo kahe, uski koi ginti nahi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{model}}` | Model se poochhta hai. `say` lautata hai, ek text, aur kaam khatam; ya `call`, `tool` aur `args` ke saath |
| `{{run}}` | Tool chalata hai aur result lautata hai. `{{danger}}` batata hai ki insaan ki haan chahiye ya nahi |
| `{{db_run}}`, `{{db_all}}` | SQLite file par ek statement chalate hain, file restart ke baad bhi rehti hai. Pehla batata hai kitni row badli, doosra rows deta hai |
| `{{now}}` | Samay milliseconds me. Checks ise `POST /clock` se badhate hain |

Model ko kuch yaad nahi rehta. Use poori baatcheet milti hai, ek list: `role`: `"user"` aur `text`, phir baari-baari `role`: `"model"` aur `call` jaisi aayi waisi hi, aur `role`: `"tool"` aur uska `result`. Tables aap tay karo.
