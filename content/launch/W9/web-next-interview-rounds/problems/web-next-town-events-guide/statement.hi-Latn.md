Nadipur Today ko kite week se pehle ek chhota events guide chahiye. Desk ne events ek file me type kar diye hain, usi order me jisme logon ne diye. Design bhi taiyaar hai. Pages tumhe banane hain.

**`app/` aur `components/` ki paanch khuli files me site banao.** Apni files bhi jod sakte ho. `lib/events.ts` me events, wards aur `dayLabel()` hain; wo file, layout aur style sheet waise hi rahenge.

| Address | Wahan kya hai |
|---|---|
| `/` | Heading `Events in Nadipur`. Phir har us din ke liye jisme events hain, din ek `<h2>` me, jaise `Thursday 14 January 2027`, aur uske neeche us din ke events, har ek ke saath time aur ward: `07:30, Ghat` |
| `/events/kite-morning` | Event: `<h1>` me uska title, din aur time `Thursday 14 January 2027, 07:30` ki tarah, jagah, uske baare me text, aur ward ke naam wala link jo us ward ke page par jaata hai |
| `/wards/old-bazaar` | Heading `Events in Old Bazaar`, aur sirf us ward ke events, har ek ke saath din aur time: `Saturday 16 January 2027, 10:30` |

**Lists.** Din aur events time ke hisaab se hain, sabse pehle wala upar, `/` par bhi aur ward pages par bhi. Har event page ke `<main>` me ek `<li>` hai, aur usme ek hi link hai: event ka title, jo uske page par jaata hai.

**Jis ward me koi event nahi**, wahan uski heading hai, `No events in Tekdi yet` text hai (apne naam ke saath), aur koi list item nahi.

**Browser ke tab ka title.** Event ka page: `Kite morning on the steps | Nadipur Today`. Ward ka page: `Events in Old Bazaar | Nadipur Today`. Baaki pages par `Nadipur Today` hi rehta hai.

**Upar links ki line** `WardNav` hai, har page par: `All events`, phir file ke order me paanchon wards. Jis page par ho, uske link par `aria-current="page"` hota hai, aur kisi doosre link par nahi. Event ke page par, aur jo page hai hi nahi uspar, kisi bhi link par nahi hota.

**Jo page hai hi nahi** (anjaan event, anjaan ward, koi bhi aur address), wo status 404 deta hai, heading `We could not find this page`, aur `See all events` link jo `/` par jaata hai.

**Ek page se doosre page.** In me se kisi bhi link par click karne se agla page aata hai, aur browser poori site dobara load nahi karta. Phone par, 375 px chaudai me, kuch bhi sideways scroll nahi hota.

Example: 16 January ko chaar events hain. `<h2>` ek hi baar hai, aur uske neeche pehla event `Free blood pressure camp` hai, 09:00 par.
