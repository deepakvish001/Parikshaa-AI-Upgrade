**`index.html` me parcel slip ke chaaron fields poore karo, taaki office ko sahi lines milen.** Form ke paas wala gehra box live dikhata hai ki kya bheja jaayega. Labels, `style.css`, `script.js` aur `parcel.svg` tayyar hain.

| Label | `name` | Kya jaata hai |
|---|---|---|
| `Sender` | `sender` | jo likha gaya |
| `Town` | `town` | jo likha gaya |
| `What is inside` | `inside` | `Books` ke liye `books`, `Clothes` ke liye `clothes`, `Glass things` ke liye `glass` |
| `Handle with care` | `care` | tick ho to `yes`, na ho to kuch nahi |

`Town` likhte waqt towns bhi sujhata hai:

- Ye paanch ek `<datalist>` me rakho, isi order me: `Nashik`, `Indore`, `Guntur`, `Salem`, `Siliguri`. List ko field se jodo.
- Koi aur town bhi likha ja sakta hai, aur slip usi ke saath print hoti hai.

Page khulte waqt box par tick nahi hai, aur page ke shabd waise hi rehte hain.

Example: `Asha`, `Nashik`, `Glass things`, box par tick. Office ko `sender = Asha`, `town = Nashik`, `inside = glass` aur `care = yes` milta hai. Neeche page kehta hai `Towns it suggests: Nashik, Indore, Guntur, Salem, Siliguri`.
