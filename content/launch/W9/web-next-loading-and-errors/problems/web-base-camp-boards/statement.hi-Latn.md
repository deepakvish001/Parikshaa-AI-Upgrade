Base camp par do boards latke hain: radio aur mausam. Site par wo apne-apne hisse hain, `app/camp/@radio` aur `app/camp/@weather` me. Unke pages taiyaar hain, aur `/camp` aur `/camp/teams` bhi. Boards abhi koi nahi dikhata.

**`app/camp` ki chhe khuli files poori karo.** Layout ko har board ek prop ki tarah milta hai, jiska naam uske folder ka naam hai.

- Page ke apne text ke neeche dono boards `boards` class wale element me hain. Ye `/camp` ke liye bhi hai aur `/camp/teams` ke liye bhi.
- Boards ek doosre ka wait nahi karte, aur baaki page dono me se kisi ka nahi. Radio ke jawab tak uski jagah kehti hai `Listening to the radio…`; mausam ke liye `Reading the instruments…`.
- Instruments jam jaayein to unki jagah kehti hai `The instruments do not answer`, aur ek button `Try again` hai. Wo page load kiye bina unse phir poochta hai. Camp aur radio waise hi rehte hain.
- `/camp/teams` wahi boards dikhata hai, chahe koi link se aaye, address type kare, ya page dobara load kare. Is address ke liye slots ka apna koi page nahi hai.

Aazmaane ke liye: `POST /desk` `{"frozen": true}` ke saath. `GET /visit?path=/camp&hold=radio` dikhata hai ki radio dheema ho to visitor ke paas kya hai (`first`), aur `hold=weather` mausam ke liye yahi dikhata hai.
