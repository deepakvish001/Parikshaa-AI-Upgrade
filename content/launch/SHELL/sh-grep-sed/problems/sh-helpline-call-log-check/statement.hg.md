Hospital ki helpline har call ki ek line haath se likhti hai. Records mein sirf poori tarah sahi lines ja sakti hain.

**Good line** bilkul `DATE TIME PHONE WARD` hai, hisson ke beech ek space, aur aage peeche kuch nahi:

- `DATE` `DD/MM/YYYY` hai: din `01` se `31`, mahina `01` se `12`, saal `2000` se `2099`. Mahine mein kitne din hain, ye check mat karo.
- `TIME` `HH:MM` hai, `00:00` se `23:59` tak.
- `PHONE` 10 digits hai, pehla `6` se `9`. Uske aage `+91-` ya `0` ho sakta hai.
- `WARD` ek letter `A` se `F`, ek `-`, aur `1` se `99` tak number hai, aage zero ke bina.

**Function `check_log file` likho.** Har good line ke liye, order mein, `YYYY-MM-DD HH:MM XXXXXXdddd WARD` print karo, jahan `dddd` phone ke aakhri chaar digits hain. Phir `bad K` print karo, jahan `K` un lines ki ginti hai jo good nahi hain. Khaali line good nahi hai.
