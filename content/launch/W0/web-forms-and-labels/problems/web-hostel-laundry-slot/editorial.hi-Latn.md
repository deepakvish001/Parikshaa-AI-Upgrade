## Idea

Browser ko do dabbe aur do heading nahi dikhte. Use radio buttons aur unka `name` dikhta hai. Naam ek, to sawaal ek aur jawab bhi ek. Starter me chhe ke chhe par `slot` hai, yaani page ek hi sawaal poochh raha hai jiske chhe jawab hain. Isliye machine chunte hi din hat jaata hai.

To do cheezein alag karni hain: **name**, taaki jawab aapas me na ladein, aur **id**, taaki labels na uljhein.

## Kadam-kadam

**1. Har sawaal ka ek name.** Pehle teen ko `name="day"` do aur baaki teen ko `name="machine"`. Ab har group apni choice yaad rakhta hai. Arrow keys bhi name ke hisaab se chalti hain: ek din se doosre din par jaati hain, machines me kabhi nahi ghusti.

**2. Har jawab ki ek value.** Form name aur value bhejta hai, button ke paas likhe shabd nahi. `any` dono groups me ho sakta hai, kyunki `day=any` aur `machine=any` phir bhi alag hain.

**3. Har button ki apni id.** Do labels par `for="any"` tha, aur page par wahi id do baar thi. Aise me label ko sirf pehla wala milta hai. Aage sawaal ka naam jod do, phir koi id takra nahi sakti:

```html
<div class="choice"><input type="radio" name="machine" value="any" id="machine-any"><label for="machine-any">Any</label></div>
```

**4. Khud sawaal.** Akela "Any" kam batata hai: any kya? Jo log dabba nahi dekh sakte, unhe `<legend>` batata hai:

```html
<fieldset class="group">
  <legend>Machine</legend>
  …
</fieldset>
```

Group me aate hi zyadatar screen reader legend bolte hain: "Machine, Any, radio button".

## Aam galtiyan

- **Har button ka alag name.** Phir koi kisi ko nahi hatata, aur `Saturday` aur `Sunday` dono ek saath chune ja sakte hain.
- **Name naye, id purani.** Page poora lagta hai. Pata usi ko chalta hai jo doosre `Any` par click karta hai.
- **`<legend>` ki jagah bold line.** Aankhein use choices se jod leti hain; screen reader nahi jodta.
- **Value na dena.** Student kuch bhi chune, form `day=on` hi bhejta hai.

## Poora solution

[[code-tabs]]
