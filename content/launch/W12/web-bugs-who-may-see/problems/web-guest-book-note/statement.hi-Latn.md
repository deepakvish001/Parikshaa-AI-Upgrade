**Dhoondho ki guest ka note page par code kaise chalata hai aur doosra guest use badal kaise sakta hai, aur theek karo; baaki har jawab waisa hi rahe.** Guest book sambhalne wali likhti hain:

> Ravivar ko kisi ne ek note chhoda, "Nice stay". Tab se book kholne par upar ek chhoti tooti picture dikhti hai, aur browser ke tab par "Free lunch" aata hai. Unka town aisa hai: `Pune<img src=x onerror="document.title='Free lunch'">`.
>
> Aur Anjali Deo ka note "Quiet at last" ab kehta hai "Too quiet, nothing to do here". Room 3 ke Farhan, jo computer padhte hain, muskura kar kehte hain "kuch try kiya".

**App ko kaise chalna chahiye**

- Guest kisi bhi field me jo likhe, wo book ke page `/` aur owner ke album page `/print` par akshar-akshar text dikhta hai, purane notes bhi. `/api/notes` use jaisa likha waisa deta hai.
- `POST /api/notes` `{"town", "title", "text"}` signed-in guest ko `201` ke saath note deta hai.
- `PATCH /api/notes/:id` `{"title", "text"}` `200` ke saath note deta hai, wahin `DELETE` `204`. Dono sirf likhne wale aur owner ke liye. Doosre guest ko `403`, bina sign in ke `401`, anjaan note par `404`.
- `/print` sirf owner ke liye, warna `403`.

Try karo: `Room 2` code `fern-26` (Anjali), `Room 3` code `moss-71` (Farhan), `Office` code `tea-1987` (Sheela). Fixed files: style sheet aur dono data files.
