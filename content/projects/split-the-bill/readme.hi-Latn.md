Dost ek trip ka kharch baant-te hain. Har koi likhta hai ki usne kya diya aur kiske liye, aur service batati hai kaun kitna deta hai.

Server har request padhta hai aur use `{{main}}` ke `{{handle}}` ko deta hai. **Aap `{{main}}` badalte ho, aur apni files jod sakte ho.** Kaun si table banani hai, ye aapke haath me hai.

## Ise kya karna hai

Saara paisa paise me hai, poora number.

| Request | Sahi jawab | Mana |
|---|---|---|
| `POST /groups`, `group`, `members` ke saath | `201`, `group`, `members` | `409` `group_exists` |
| `GET /groups/:group` | `200`, `group`, `members`, `balances`: har ek me `member`, `balance` | |
| `DELETE /groups/:group/members/:member` | `200`, `members` | `404` `no_such_member`, `409` `not_settled` |
| `POST /groups/:group/expenses` | `201`, kharch | `400` `bad_amount`, `404` `no_such_member`, `400` `bad_split` |
| `PUT /groups/:group/expenses/:id` | `200`, kharch | `404` `no_such_expense`, `409` `member_left`, phir upar jaise |
| `DELETE /groups/:group/expenses/:id` | `200`, `id` | `404` `no_such_expense`, `409` `member_left` |
| `POST /groups/:group/payments`, `from`, `to`, `amount` ke saath | `201`, wahi teeno | `400` `bad_amount`, `404` `no_such_member` |
| `GET /groups/:group/settle` | `200`, `payments`: har ek me `from`, `to`, `amount` | |

Mana karna matlab `error` me uska shabd. Kai lagte hon to pehla bolo. Anjaan group har jagah `404` `no_such_group` hai.

Kharch me `paid_by`, `amount` aur `how` hain: `"equal"`, `among` ke saath, naamon ki list (na ho to saare member), `"shares"`, `shares` ke saath, jaise `{"riya": 2, "aman": 1}`, ya `"exact"`, `exact` ke saath, har ek ke paise. Jawab me `id` (aap banate ho), `paid_by`, `amount`, `how` aur `parts` hain: har ek me `member`, `owes`.

## Niyam

1. Member ki list alphabet ke order me hai. Naam chhote letters me hain.
2. Har koi apna hissa deta hai, neeche ki taraf round kiya hua. Bache hue paise `parts` ke pehle naamon ko ek-ek milte hain.
3. Jo `amount` 0 se upar nahi wo `bad_amount` hai. `exact` ka jod usse na mile, ya koi naam hi na ho, to `bad_split`.
4. `balance` matlab member ne jo diya, usme se jo wo deta hai wo kam. 0 se upar ho to use paisa milna hai. Saare balance ka jod 0 hai.
5. `PUT` poora kharch badal deta hai, usi `id` par.
6. Chukta karna: jo sabse zyada deta hai wo use deta hai jise sabse zyada milna hai, jitna dono me ho sake, jab tak koi kuch na deta ho. Barabar ho to alphabet me pehla.
7. Payment dono balance badalta hai. Use badla ya delete nahi kiya ja sakta.
8. Sirf wahi member ja sakta hai jiska balance 0 hai. Jis kharch me koi ja chuka member hai use badla ya delete nahi kiya ja sakta.
9. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein, aur restart ke baad bhi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{run}}`, `{{all}}` | Likhne wala ek statement, jo batata hai kitni row badli. Ek query. Har ek thoda samay leta hai |
| `{{whole}}` | Kai kaam ek saath: beech me kuch nahi aata, aur sab likha jaata hai ya kuch nahi |
