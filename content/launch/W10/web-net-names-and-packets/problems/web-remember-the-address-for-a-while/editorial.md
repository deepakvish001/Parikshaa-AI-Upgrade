## Problem

**For each question, does the answer come from memory or from the server?**

```text
Input                                Output
7                                    192.0.2.7 server
SET 0 parcel.example 192.0.2.7 60    192.0.2.7 cache 40
ASK 10 parcel.example                192.0.2.7 cache 20
ASK 30 parcel.example                192.0.2.9 server
SET 40 parcel.example 192.0.2.9 20   192.0.2.9 cache 15
ASK 50 parcel.example                2
ASK 75 parcel.example
ASK 80 parcel.example
```

The server gives 60 seconds at second 10, so the answer is used at 30 and at 50. At 75 it is over, and the server gives the new address with 20 seconds: at 80 there are 15 left.

## Understand The Problem

- The life of an answer begins when it is received, not when the server's data was set.
- A change on the server is seen only after the remembered answer is over.
- A TTL of 0 allows the one question that is being answered.

> **Note:** This is why a site that moves can show the old machine for hours to some people. Ask a DNS cache twice with `dig`, and the seconds it shows go down. The rules are in RFC 1035 and RFC 2181; real caches may also forget an answer earlier.

## Coming Up With The Solution

### Example 1: a short life

TTL 5, asked at seconds 2, 4, 7 and 8. At 2 the server answers, and the life ends at 7. At 4 the memory helps with 3 seconds left. At 7 it is over: the server is asked, the new end is 12. At 8 there are 4 left. Two calls.

**Why this example?** second 7 is the first one in which the answer may not be used.

### Brute force

Keep every answer in one list and search it at each question. With 15000 events that can be over 50 million looks.

### Optimal

Keep a `Map` from the name to the address and the second `end = time + ttl`. A question compares `time < end`. If it holds, `end - time` seconds are left. If not, ask the server and write a new entry, unless the TTL is 0.

## Writing The Solution

Make one `NameCache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Moving `end` forward each time the entry is used. A name that people ask for all day would then keep its old address for ever.

**Write down when an answer ends, and one comparison decides.**
