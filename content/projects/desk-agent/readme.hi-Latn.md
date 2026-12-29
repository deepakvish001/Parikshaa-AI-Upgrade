College desk ka ek madadgaar. Student usse sawaal poochhte hain. Kya pata karna hai ye model tay karta hai, aur jawab college ke desk jaante hain.

Server, model aur desk likhe hue hain. `{{main}}` inke beech khada hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Model banaya hua hai aur uske jawab tay hain: wo kaun se sawaal jaanta hai, ye uski file me padh lo.

## Ise kya karna hai

| Request | Sahi jawab |
|---|---|
| `POST /ask`, `question` ke saath | `200`, `answer`: model ne jo kaha, aur `turns`: aapne model se kitni baar poocha |
| Wahi, par model khatam nahi karta | `200`, `answer`: `null`, `stopped`: `"too_many_turns"`, `turns`: `6` |

## Model se baat karna

Aap `{{model}}` ko poori baatcheet ke saath bulate ho, ek list. Do call ke beech model ko kuch yaad nahi rehta.

| Message | Kab |
|---|---|
| `role`: `"user"`, `text` | Sawaal, hamesha pehle |
| `role`: `"model"`, `calls` | Model ne jo maanga, list jaisi aayi waisi hi |
| `role`: `"tool"`, `id`, `result` | Ek call ka result, usi call ki `id` ke saath |

Wo `say` lautata hai, ek text, aur kaam khatam. Ya `calls` lautata hai, ek ya zyada, har ek me `id`, `tool` aur `args`. Tab dobara poochhne se pehle har call ka result chahiye.

## Tools

`tools` me har tool apne naam se hai. `args` batata hai ki kaun se argument chahiye aur kis kism ke, jaise `roll` `{{kind}}` hai. `safe` batata hai ki use dobara chala sakte ho ya nahi. `{{run}}` use chalata hai aur result lautata hai.

## Niyam

1. Jab tak model kuch bol na de tab tak chalo, zyada se zyada 6 turn. Chhatha turn bhi tool maange to unhe mat chalao: ruk jao.
2. Ek turn ki call ek saath chalti hain, ek ke baad ek nahi.
3. Jo tool hai hi nahi uska result hai `error`: `"no_such_tool"`.
4. Argument kam ho ya galat kism ka ho, to tool **nahi** chalta. Result hai `error`: `"bad_args"`, aur `arg`: us argument ka naam.
5. Jo desk jawab nahi deta wo error throw karta hai. Tool `safe` hai to phir koshish karo, kul 3 baar. Safe nahi to dobara kabhi nahi. Phir bhi fail ho to result hai `error`: `"tool_failed"`.
6. Inme se kisi se sawaal khatam nahi hota. Model ko result milta hai aur wo tay karta hai.
7. Do student ek hi pal me poochh sakte hain. Unke sawaalon ka aapas me koi lena-dena nahi.
