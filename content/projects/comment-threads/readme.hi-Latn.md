Student hostel ke notice ke neeche comment likhte hain, ek doosre ko jawab dete hain aur like dabate hain.

Server har request padhta hai aur use `{{main}}` ke `{{handle}}` ko deta hai. **Aap `{{main}}` badalte ho, aur apni files jod sakte ho.** Kaun si table banani hai, ye aapke haath me hai.

## Ise kya karna hai

| Request | Sahi jawab | Mana |
|---|---|---|
| `POST /notices/:notice/comments`, `student`, `text`, aur reply ho to `parent` ke saath | `201`, comment | `400` `empty_text`, `404` `no_such_comment`, `410` `is_deleted` |
| `GET /notices/:notice/comments` | `200`, `count`, `comments`, `next` | |
| `GET /comments/:id/replies` | `200`, `comments`, `next` | `404` `no_such_comment` |
| `DELETE /comments/:id?student=riya` | `200`, comment | `404` `no_such_comment`, `410` `is_deleted`, `403` `not_yours` |
| `PUT` ya `DELETE /comments/:id/likes/:student` | `200`, `likes` | `404` `no_such_comment`, `410` `is_deleted` |

Mana karna matlab `error` me uska shabd. Kai lagte hon to wo bolo jo yahan pehle likha hai.

Comment matlab `id`, `student`, `text`, `likes`, `replies`, `deleted`. `id` aap banate ho: ek number, ya letters aur digits ka text.

## Niyam

1. Sirf space wala `text` khaali hai. `parent` usi notice ke neeche hona chahiye, warna `no_such_comment`.
2. Notice par wo comment dikhte hain jo reply nahi hain. `sort` `new` ho, ya ho hi nahi, to sabse naya pehle. `liked` ho to sabse zyada like wala pehle, aur barabar ho to naya pehle. Replies me sirf seedhe reply hain, sabse purana pehle.
3. Ek page me `size` comment hain, na likho to 10. `next` ek text hai, ya `null` jab aage kuch na ho. Use `after` me do to agla page aata hai. Usme sirf letters, digits, `.`, `-` aur `_` rakho.
4. Do page ke beech log likhte, like karte aur delete karte hain. `next` se aage badhte hue na koi comment do baar dikhta hai, na koi chhoot-ta hai, jab tak uske apne like na badle hon.
5. Delete kiya comment apni jagah rehta hai, apne like aur reply ke saath. `deleted` `true` hai, `student` aur `text` `null` hain.
6. Student ek comment ko ek baar like karta hai. Doosra `PUT`, ya bina like ka `DELETE`, kuch nahi badalta.
7. `replies` neeche ke saare comment ginta hai, har gehrai par. `count` notice ke neeche ke saare. Delete kiye hue nahi ginte.
8. Ek page padhne me zyada se zyada 4 query lagti hain, aur wo zyada se zyada `size` + 10 row deti hain, thread kitna bhi lamba ho.
9. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein, aur restart ke baad bhi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{run}}`, `{{all}}` | Likhne wala ek statement, jo batata hai kitni row badli. Ek query. Har ek thoda samay leta hai |
| `{{whole}}` | Kai kaam ek saath: beech me kisi aur ka kuch nahi aata, aur sab likha jaata hai ya kuch nahi |
