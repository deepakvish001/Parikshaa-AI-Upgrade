**`app/` aur `components/` ki paanch khuli files me ek chhota events guide banao.** Files jod sakte ho. `lib/events.ts` me events (time ke order me nahi), wards aur `dayLabel()` hain; wo file, layout aur style sheet waise hi rahenge.

| Address | Wahan kya hai |
|---|---|
| `/` | Heading `Events in Nadipur`. Phir har events wale din ke liye din ek `<h2>` me, jaise `Thursday 14 January 2027`, aur neeche us din ke events, har ek ke saath time aur ward: `07:30, Ghat` |
| `/events/kite-morning` | Event: `<h1>` me title, din aur time `Thursday 14 January 2027, 07:30` ki tarah, jagah, uske baare me text, aur ward ke naam wala link jo us ward ke page par jaata hai |
| `/wards/old-bazaar` | Heading `Events in Old Bazaar`, aur sirf us ward ke events, har ek ke saath din aur time: `Saturday 16 January 2027, 10:30` |

**Lists.** Din aur events time ke hisaab se hain, sabse pehle wala upar, `/` aur ward pages dono par. Har event page ke `<main>` me ek `<li>` hai jisme ek hi link hai: event ka title, jo uske page par jaata hai.

**Jis ward me koi event nahi**, wahan uski heading, `No events in Tekdi yet` text (apne naam ke saath), aur koi list item nahi.

**Browser tab ke title.** Event page: `Kite morning on the steps | Nadipur Today`. Ward page: `Events in Old Bazaar | Nadipur Today`. Baaki par `Nadipur Today` hi.

**Upar links ki line** `WardNav` hai, har page par: `All events`, phir file ke order me paanchon wards. Jis page par ho, uske link par `aria-current="page"` hai, kisi doosre par nahi. Event page aur missing page par kisi par bhi nahi.

**Missing page** (anjaan event, anjaan ward, koi aur address) status 404 deta hai, heading `We could not find this page`, aur `/` par jaane wala link `See all events`.

**Ek page se doosre page.** In me se kisi link par click karne se agla page poora page load kiye bina aata hai. 375 px chaude phone par kuch bhi sideways scroll nahi hota.

Example: 16 January ko chaar events hain. `<h2>` ek hi baar hai, aur uske neeche pehla event `Free blood pressure camp` hai, 09:00 par.
