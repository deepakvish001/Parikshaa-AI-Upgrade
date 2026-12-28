Chandni Hill ke neeche ek page upar wale station se poochhta hai ki ropeway me kitni seats bachi hain. Code jawab ka intezaar nahi karta, isliye board par `[object Promise] seats left` likha aata hai.

`server.ts` ka `seatsLeft(tripId)` ek `Promise<number | null>` deta hai: number nahi, balki ye vaada ki number ya `null` aayega. `async` function use `await` kar sakta hai, aur khud bhi promise hi deta hai.

**`enquiry.ts` ke dono functions theek karo, unke types bhi.** Baaki files fixed hain.

`seatLine(tripId)` ek trip ke text ka promise deta hai:

- `null`, yaani trip nahi chal rahi: `Not running`
- `0`: `Full`
- `1`: `1 seat left`
- zyada, jaise 12: `12 seats left`

`seatsInAll(tripIds)` seats ke jod ka promise deta hai. Jo trip nahi chal rahi wo 0 jodti hai, aur khaali list par jawab 0 hai. **Saari trips ke baare me ek saath poochho**, ek ke baad ek nahi; page dikhata hai ki ek waqt me kitne sawaal khule the.

`rules.ts` me aisi lines hain jo types ko rokni chahiye, har ek `@ts-expect-error` ke neeche. Tumhare types kisi ko jaane dein to wahi line error ban jaati hai, aur Submit pass nahi hota. `enquiry.ts` me `any` ya `as` mat lagao.

**Example.** Saturday par `12 seats left`, `1 seat left`, `Not running`, `24 seats left` dikhta hai. Phir **Count all seats** dabane par `37 seats in all, 4 trips asked at one time` aata hai.
