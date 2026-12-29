**Function `show_alerts` likho** jo log ki har alert line ko uske aas paas ki lines ke saath print kare.

`$1` hai `B` aur `$2` hai `A`; log standard input par aata hai. Har log line `HH:MM LEVEL message` hai.

Line **alert line** hai agar uska level, yaani time ke theek baad wala word, theek `ALERT` hai. Message ke andar ka `ALERT` nahi gina jaata, aur `ALERTS` jaisa level bhi nahi.

- Har alert line ko uske pehle ki `B` lines aur baad ki `A` lines ke saath, log ke order mein print karo (shuru ya end par kam ho sakti hain).
- Har line zyada se zyada ek baar. Chuni hui lines jo chhoo jaayen ya overlap karein, ek block banati hain.
- Jo do blocks log mein saath saath nahi hain unke beech `--` line likho, chahe `A` aur `B` `0` hon.

Koi alert na ho to program `ALL CALM` print karta hai.
