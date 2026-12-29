The logins of a college library's site. A login on a device gives a token, which the device sends with every request. One login is one **session**.

The bugs are in `{{main}}`. **You change `{{main}}` and nothing else.**

## What people say

1. "I logged out at the library desk. The next person pressed Back and was in my account."
2. "I lost my phone and pressed Log out everywhere. Whoever has it can still read my page."
3. "The desk stayed open all afternoon, because I was busy on my phone." And: "The screen in the hall refreshes every minute. It has been logged in since Monday."
4. "Somebody knew my password, so I changed it. They are still inside."
5. "I typed my neighbour's email for fun. Now I know that they are a member here."

## What it must do

Requests with a star need the header `authorization: Bearer <token>`. Without the token of a live session they answer `401` with `log_in_first`.

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /login` with `email`, `password`, `device` | `200`, `token` | `401` `wrong_login` |
| `POST /forgot` with `email` | `202`, `{}` | |
| `GET /me` * | `200`, `name`, `device` | |
| `GET /devices` * | `200`, `devices`: those with a live session of this member, oldest login first | |
| `POST /logout` * | `200`, `{}` | |
| `POST /logout-everywhere` * | `200`, `ended`: how many sessions were ended | |
| `POST /password` * with `old`, `new` | `200`, `ended` | `403` `wrong_password` |

## Rules

1. A session ends when 30 minutes have passed since its own last request. Other devices do not count.
2. A session also ends 4 hours after its login, however busy it is. For both limits, exactly that long is already over.
3. A session that has ended stays ended.
4. Log out ends this session alone. Log out everywhere ends every session of this member, this one too.
5. A new password ends all other sessions of this member. The one that changed it goes on. If `old` is wrong, nothing changes.
6. A stranger cannot find out who is a member. A wrong password and an unknown email get the same answer from `/login`, and `/forgot` always answers the same. Only a member gets a mail.

## What you are given

| Call | What it does |
|---|---|
| `{{check}}` | Is this the member's password? For an unknown email: no |
| `{{set}}` | Keeps a new password |
| `{{mail}}` | Sends a mail |
| `{{now}}` | The time in milliseconds. The clock stands still until a request moves it |
