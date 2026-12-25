## Samasya

**Har user ki referral chain ka root, uski depth aur raaste ke naam do.**

## Samasya samjho

Ye ek forest par neeche chalna hai: kai trees, har ek root se shuru. Asli pakad ye tay karna hai ki root kaun hai. NULL teen tareekon mein se sirf ek hai.

> **Note:** Recursive query sirf wahi rows lautati hai jo anchor se pahunchi ja sakti hain. Anchor se chhoota user aur uske neeche sab bina kisi error ke gayab ho jate hain.

**Kyun ye example?** Chetan, Asha se do links door hai, isliye ek self-join se uska root nahi milta.

## Hal tak pahuncho

Anchor saare roots chunta hai: NULL referrer, self-referral, ya aisa referrer jo table mein `NOT EXISTS` ho. Har root apni id, depth 0 aur apna naam le kar chalta hai.

Recursive step un users ko jodta hai jinka `referred_by` chain mein maujood user ke barabar hai. `root_id` copy hota hai, `depth` mein 1 judta hai aur `path` mein naam lagta hai.

Self-referral bug ek kadam ka loop hai. Self-referrer root hai, aur step use khud ka bachcha maan kar baar baar dhoondta rahega. `u.user_id <> c.user_id` ise rokta hai. Isse lamba koi loop nahi, to query khatam hoti hai.

## Code likho

[[code-tabs]]

```sql
WITH RECURSIVE chain(user_id, root_id, depth, path) AS (
  SELECT u.user_id, u.user_id, 0, u.name
  FROM users AS u
  WHERE u.referred_by IS NULL
     OR u.referred_by = u.user_id
     OR NOT EXISTS (SELECT 1 FROM users AS r WHERE r.user_id = u.referred_by)
  UNION ALL
  SELECT u.user_id, c.root_id, c.depth + 1, c.path || ' > ' || u.name
  FROM chain AS c
  JOIN users AS u
    ON u.referred_by = c.user_id
   AND u.user_id <> c.user_id
)
SELECT user_id, root_id, depth, path
FROM chain
ORDER BY depth, user_id;
```

Ye mat maano ki referrer ki id uske laaye logon se chhoti hogi; ids join karne ke order mein nahi hain.

## Jaancho aur seekho

Delete ho chuka referrer jiske followers hain, followers wala self-referrer, saat ki chain aur repeat naam test karo.

Time complexity: har user ek baar banta hai. `referred_by` par index ho to walk lagbhag O(n log n) hai; na ho to SQLite temporary index banata hai. Path strings depth ke saath badhti hain, isliye text ka kaam O(n * h) hai. Aakhri sort O(n log n).

Agar lambe loop bhi ho sakte, to visited ids ek column mein rakhte aur unmein se kisi par dobara kadam nahi rakhte.
