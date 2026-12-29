**`app/camp` ki chhe khuli files poori karo taaki camp pages par do boards, radio aur mausam, dikhein.** Boards parallel route slots hain, `app/camp/@radio` aur `app/camp/@weather` me; unke pages taiyaar hain, aur `/camp` aur `/camp/teams` bhi. Layout ko har board uske folder ke naam wale prop me milta hai.

- Page ke apne text ke neeche dono boards `boards` class wale element me hain, `/camp` aur `/camp/teams` dono par.
- Boards ek doosre ka wait nahi karte, aur baaki page dono me se kisi ka nahi. Radio ke jawab tak uski jagah `Listening to the radio…` hai; mausam ke liye `Reading the instruments…`.
- Instruments jam jaayein to unki jagah `The instruments do not answer` hai, ek button `Try again` ke saath. Wo page load kiye bina unse phir poochta hai. Camp aur radio waise hi rehte hain.
- `/camp/teams` wahi boards dikhata hai, chahe koi link se aaye, address type kare ya reload kare. Is address ke liye slots ka apna koi page nahi hai.

Try karne ke liye: `POST /desk` `{"frozen": true}` ke saath. `GET /visit?path=/camp&hold=radio` dikhata hai ki radio dheema ho to visitor ke paas kya hai (`first`), aur `hold=weather` mausam ke liye yahi.
