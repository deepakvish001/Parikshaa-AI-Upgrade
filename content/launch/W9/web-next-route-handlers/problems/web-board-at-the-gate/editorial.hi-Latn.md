## Address jiska koi page nahi

`app` ke jis folder me `page.tsx` hai wo page se jawab deta hai. Jis folder me `route.ts` hai wo us cheez se jawab deta hai jo tum return karo. Folder ka path hi address hai: `app/api/next-trek/route.ts` `/api/next-trek` ke liye jawab deti hai. `api` shabd ka koi khaas matlab nahi, bas ek achhi aadat hai.

Function ka naam request ka method hai. `GET` poochhne ke liye hai. Koi yahan `POST` bheje to Next.js khud 405 jawab deta hai, kyunki us naam ka koi function wahan nahi hai.

## Jawab

```ts
export async function GET() {
  return Response.json(await nextTrek());
}
```

`Response` Next.js ki apni cheez nahi hai. Ye wahi class hai jo browsers me hoti hai, wahi jo `fetch` deta hai. `Response.json` do kaam karta hai: object ko text banata hai, aur header `content-type: application/json` likhta hai. Board text par bharosa karne se pehle yahi header dekhta hai.

## Har baar taaza

Aisa `GET` har request par chalta hai. Isliye seats ki ginti hamesha isi pal ki hoti hai. (Jis page me kuch badalta nahi wo alag hai: wo ek baar draw hota hai, jab site build hoti hai.)

## Aam galtiyan

- **`await` bhoolna.** `Response.json(nextTrek())` promise ko hi JSON bana deta hai. Nateeja `{}` hota hai, status 200 ke saath, aur koi error nahi batata.
- **`new Response(JSON.stringify(…))`.** Letters sahi hain, par header kehta hai plain text.
- **Object ki jagah ek vaakya.** Insaan usme se naam nikaal lega; program ko ye karna nahi padna chahiye.

[[code-tabs]]
