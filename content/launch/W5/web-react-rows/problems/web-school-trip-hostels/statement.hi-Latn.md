Ek school trips par jaata hai, aur students apne forms ek ek karke dete hain. Isliye list mili-juli hai: ek hi hostel ke do students paas paas hon, ye zaroori nahi. Teacher har hostel ko apne alag card par dekhna chahti hain. **`hostel-lists.jsx` me component `HostelLists` likho.** Baaki files fixed hain. Buttons trip chunte hain, aur tumhare component ko us trip ki list `students` me milti hai. Har student ki ek `id`, ek `name`, ek `grade` aur ek `hostel` hai.

- Har hostel class `hostel` wala **ek** `<section>` hai, list chahe kitni bhi mili-juli ho. Sabko class `hostels` wale `div` ke andar rakho.
- Section me ek `<h2>` hai jisme hostel ka naam aur wahan sone walon ki ginti hai: `Alaknanda: 3 students`. Ek ho to `Mandakini: 1 student`.
- Uske neeche us hostel ki **apni** `<ul>` hai, aur uske har student ka ek `<li>`: `Aarav, 7A`.
- Hostels **usi order me hain jisme wo pehli baar aate hain** `students` me. Har hostel me students list ka order rakhte hain.
- Trip me koi student na ho to koi section nahi, sirf class `empty` wala ek paragraph: `No students yet`.

**Example.** Rishikesh me pehla section kehta hai `Alaknanda: 3 students`, aur uske neeche `Aarav, 7A`, `Chirag, 7A` aur `Farhan, 7B`.
