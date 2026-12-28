Log ye parcel slip bharte hain, par office tak lagbhag kuch nahi pahunchta. Form ke paas wala gehra box usi waqt dikhata hai ki kya bheja jaayega. **`index.html` me chaaron fields poore karo, taaki office ko sahi lines milein.** Labels, `style.css`, `script.js` aur `parcel.svg` taiyaar hain.

| Label | `name` | Kya jaata hai |
|---|---|---|
| `Sender` | `sender` | jo likha gaya |
| `Town` | `town` | jo likha gaya |
| `What is inside` | `inside` | `Books` ke liye `books`, `Clothes` ke liye `clothes`, `Glass things` ke liye `glass` |
| `Handle with care` | `care` | tick ho to `yes`, na ho to kuch nahi |

`Town` field likhte waqt sheher bhi sujhata hai:

- Ye paanch ek `<datalist>` me rakho, isi order me: `Nashik`, `Indore`, `Guntur`, `Salem`, `Siliguri`. List ko field se jodo.
- Ye sirf madad ke liye hain. Koi aur sheher bhi likha ja sakta hai, aur slip usi ke saath print hoti hai.

Page khulte waqt box par tick nahi hai, aur page ke shabd waise hi rehte hain.

Example: `Asha`, `Nashik`, `Glass things`, aur box par tick. Office ko `sender = Asha`, `town = Nashik`, `inside = glass` aur `care = yes` milta hai. Uske neeche page kehta hai `Towns it suggests: Nashik, Indore, Guntur, Salem, Siliguri`.
