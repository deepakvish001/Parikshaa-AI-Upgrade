Ek college ke result. Student apna padhte hain, teacher apne bharte hain, aur office tay karta hai ki result kab niklega.

Kise kya milega, ye `{{main}}` tay karta hai, aur wo bahut kam tay karta hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Kaun poochh raha hai ye server pehle hi pata kar chuka hai: `who` me `id` hai, `role` hai, aur teacher ke liye `subjects`.

## Ek result

`id`, `student`, `subject`, `marks`, `published` (nikla ya nahi), aur `note`, jo teacher ek doosre ke liye likhte hain.

## Kaun kya kar sakta hai

| | Kya dekhta hai | Kya dikhaya jaata hai | Kya badal sakta hai |
|---|---|---|---|
| Student | Apne wo result jo published hain | `id`, `student`, `subject`, `marks` | Kuch nahi |
| Teacher | Apne subject ka har result, published ho ya nahi | Chhe ke chhe field | `marks` aur `note` |
| Office | Har result | Chhe ke chhe field | `published` |

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `GET /results` | `200`, `results`, aur `total`: `results` me kitne hain | |
| `GET /results?student=riya&subject=maths` | Wahi, par sirf ye wale. Dono me se ek akela bhi ho sakta hai | |
| `GET /results/:id` | `200`, result | `404` `no_such_result` |
| `PATCH /results/:id`, naye field ke saath | `200`, result jaisa ab hai | `404` `no_such_result`, `403` `not_allowed` |

Key na ho to server khud `401` deta hai.

## Niyam

1. Jo result koi dekh nahi sakta, wo uske liye **hai hi nahi**. Jawab `404` aur `no_such_result` hai, theek waisa jaisa us id par jo kisi ki nahi, chahe wo padhe ya badalne ki koshish kare.
2. Ye result tak jaane wale har raaste par lagta hai. Filter list ko sirf chhota karta hai: zyada kabhi nahi dikhata.
3. `403` us result ke liye hai jise koi dekh sakta hai par is tarah badal nahi sakta.
4. Body me ek bhi field aisa ho jo ye insaan badal nahi sakta, ya koi field ho hi nahi, to poora badlaav mana hai aur kuch nahi badalta.
5. Result usi kram me rehte hain jisme rakhe hain.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{all}}` | Jitne bhi result hain, sab |
| `{{one}}` | Ek result, ya kuch nahi |
| `{{change}}` | Result par field rakh deta hai, wo kuch bhi hon, aur use lautata hai |

Ye teeno kuch nahi jaanchte. Kul 7 result hain: aazmane ke liye unhe data wali file me padh lo.
