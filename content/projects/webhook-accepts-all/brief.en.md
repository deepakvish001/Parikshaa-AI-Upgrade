## Background

A small sweet shop sends its boxes with a delivery partner. When a rider picks up a box or hands it over, the partner sends the shop a message, a **webhook**, and the customer gets an SMS. Each message is signed, so that nobody else can send one. At least that is what everybody thought.

## Your task

The code is there and on most days it works. But people complain: a parcel was "delivered" that never left the shop, real messages are refused, and a security tester has sent notes. Read what they say, find the cause of each, and mend it. What was right must stay right.

## What it tests

- Making sure who sent a message, and when
- Going from a complaint to the line that causes it
- Changing a secret key without losing a day
- Refusing without helping the one who is refused
