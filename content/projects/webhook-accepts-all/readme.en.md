A sweet shop's server. The delivery partner tells it what happened to a parcel, and it tells the customer by SMS.

The code is in `{{main}}`. **You change `{{main}}` and nothing else.** All the bugs are there.

## What people say

1. The owner: "I opened the address with a test tool. I have no key. Now A101 says delivered, and the box is here on my table."
2. The partner: "One in five of our messages comes back refused, and they are signed correctly. And since some of our riders have the new key, not one of theirs gets in."
3. A customer: "I got my box on Sunday. On Wednesday it was picked up again, says the SMS."
4. Another one: "Two SMS in the same second, for one box."
5. The security tester: "A signature that was cut off in the middle was taken as good. And when you refuse a message, your answer tells far too much."

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /hooks` | `200`, `seen`: `false` the first time, `true` for a message you already have | `401` `not_accepted`, `400` `bad_message`, `404` `no_such_order` |
| `GET /orders/:id` | `200`, `order`, `state` | `404` `no_such_order` |
| `GET /sms` | `200`, a list of all that were sent | |

The body of a message is JSON: `id`, `order`, `state`, and sometimes more. The partner sends two headers with it:

| Header | |
|---|---|
| `x-time` | When it was sent, in milliseconds |
| `x-signature` | The HMAC-SHA256, in small hex letters, of the text of `x-time`, a dot, and the body **byte for byte** as it was sent |

## Rules

1. A message is accepted only if both headers are there and the whole signature is right for a key that counts now.
2. There may be several keys, and each of them is as good as the others. A key with `until` counts before that time, and no longer from that time on.
3. `x-time` may be 5 minutes away from our clock, in both directions, and not more.
4. A message with an `id` we already have changes nothing and sends no SMS, also when copies come in the same moment. The partner repeats a message when it hears no answer, with the same `id`.
5. A message that is not accepted leaves nothing behind. The answer is always the same: `401` and `error`: `"not_accepted"`, and no other field, whatever the reason was.
6. The reason goes into our log, in a line with the word `refused`. A key or a right signature never stands in the log.
7. An accepted message that is not JSON is a `bad_message`.

Nothing has to outlive a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{keys}}` | The keys, each with `secret` and `until` |
| `{{sms}}` | Sends an SMS. It takes a moment, and it cannot be called back |
| `{{now}}` | The time in milliseconds. The checks move it with `POST /clock` |
