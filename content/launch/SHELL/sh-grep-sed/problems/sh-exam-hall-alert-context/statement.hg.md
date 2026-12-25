School apne exam hall ki baatein log lines mein likhta hai: `HH:MM LEVEL message`. Alert aaye to principal ko dekhna hai ki theek pehle aur baad mein kya hua.

Line **alert line** hai agar uska level, yaani time ke theek baad wala word, theek `ALERT` hai. Message ke andar ka `ALERT` nahi gina jaata, aur `ALERTS` jaisa level bhi nahi.

**Function `show_alerts` likho.** `$1` hai `B` aur `$2` hai `A`; log standard input par aata hai. Har alert line ko uske pehle ki `B` lines aur baad ki `A` lines ke saath, log ke order mein print karo (log ki shuruaat ya end par kam ho sakti hain). Har line zyada se zyada ek baar. Alag alerts ki chuni hui lines chhoo jaayen ya overlap karein to ek block banta hai. Jo do blocks log mein saath saath nahi hain unke beech `--` line likho, chahe `A` aur `B` `0` hon. Koi alert na ho to program `ALL CALM` print karta hai.
