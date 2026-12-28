## Samasya

**Har sawaal ka jawab yaaddasht se aata hai ya server se?**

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

Server second 10 par 60 seconds deta hai, isliye jawab 30 aur 50 par use hota hai. 75 par wo khatam hai, aur server naya address 20 seconds ke saath deta hai: 80 par 15 bache hain.

## Samasya samjho

- Jawab ki life tab shuru hoti hai jab wo mila, tab nahi jab server ka data set hua.
- Server ka badlaav tabhi dikhta hai jab yaad rakha jawab khatam ho jaaye.
- TTL 0 sirf usi ek sawaal ke liye hai jiska jawab abhi diya ja raha hai.

> **Note:** Isi wajah se jagah badalne wali site kuch logon ko ghanton purani machine dikha sakti hai. DNS cache se `dig` se do baar poocho, to dikhne wale seconds ghatte jaate hain. Niyam RFC 1035 aur RFC 2181 mein hain; asli caches jawab ko pehle bhi bhool sakte hain.

## Hal tak pahuncho

### Example 1: chhoti life

TTL 5, sawaal seconds 2, 4, 7 aur 8 par. 2 par server jawab deta hai, aur life 7 par khatam hoti hai. 4 par yaaddasht kaam aati hai, 3 seconds bache hain. 7 par wo khatam: server se poocha, naya end 12. 8 par 4 bache hain. Do calls.

**Kyun ye example?** second 7 pehla second hai jisme jawab use nahi ho sakta.

### Brute force

Har jawab ek list mein rakho aur har sawaal par use dhoondho. 15000 events par ye 50 million se zyada baar dekhna ho sakta hai.

### Optimal

Ek `Map` rakho, naam se address aur second `end = time + ttl` tak. Sawaal par `time < end` dekho. Sahi ho to `end - time` seconds bache hain. Nahi to server se poocho aur nayi entry likho, jab tak TTL 0 na ho.

## Code likho

Ek `NameCache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har baar use karne par `end` ko aage badhana. Jis naam ko log din bhar poochte hain, wo phir hamesha purana address rakhega.

**Likh lo ki jawab kab khatam hota hai, phir ek comparison faisla kar deta hai.**
