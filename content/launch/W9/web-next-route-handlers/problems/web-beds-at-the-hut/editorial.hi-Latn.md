## Ek address me do jagah

`/api/huts/lake/beds?people=4` data ke do tukde le jaata hai, aur wo function tak do raaston se aate hain:

```ts
export async function GET(request: Request, { params }: { params: Promise<{ hut: string }> }) {
  const { hut } = await params;
  const people = new URL(request.url).searchParams.get("people");
```

- **Path** batata hai ki kaunsi cheez ki baat hai. `[hut]` folder use naam deta hai, aur `params` ek promise hai jiska await karna hota hai.
- **Query** sawaal ke baare me kuch aur batati hai. Wo `params` me nahi hoti. Function use request ke address se padhta hai. `Request` ki jagah `NextRequest` lo to `request.nextUrl.searchParams` thoda chhota hai.

## Status bhi jawab ka hissa hai

App pehle status dekhta hai. 404 kehta hai "jo maang rahe ho wo hai hi nahi", 400 kehta hai "tumhara sawaal samajh nahi aaya", aur 200 kehta hai "ye lo". 200 ke andar chhupa error sirf wahi paate hain jo body dhyaan se padhein, aur aisa shayad hi koi karta hai.

Order bhi maayne rakhta hai. Pehle hut, phir `people`: jo hut hai hi nahi uske bistar ke baare me kehne ko kuch nahi.

## Text abhi number nahi hai

Address me sab kuch text hota hai. Dhokha khaane ke teen tareeke hain:

- `Number("")` `0` hai, aur `Number(" ")` bhi.
- `parseInt("3x", 10)` `3` hai, aur `parseInt("2.5", 10)` `2`.
- `Number(people) || 1` har bakwaas ko 1 bana deta hai, aur ek imaandaar 0 ko bhi 1.

`/^[1-9]\d*$/` pattern text ko pehle sign se aakhri tak dekhta hai: 1 se 9 tak ka ek digit, phir koi bhi digits. Jo paas hota hai wo 1 se upar ka poora number hai, aur kuch aur paas nahi hota.

## Zero bhi ek value hai

`if (!beds.free)` bhare hue hut ke liye true hai. Wahi poochho jo sach me jaanna hai: hut hai ya nahi, `beds === undefined`?

[[code-tabs]]
