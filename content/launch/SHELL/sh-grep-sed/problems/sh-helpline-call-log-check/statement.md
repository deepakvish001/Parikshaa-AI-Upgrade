A hospital helpline writes one line for each call, typed by hand. Only fully correct lines may enter the records.

A **good line** is exactly `DATE TIME PHONE WARD`, with one space between the parts and nothing before or after:

- `DATE` is `DD/MM/YYYY`: day `01` to `31`, month `01` to `12`, year `2000` to `2099`. Do not check how many days a month has.
- `TIME` is `HH:MM`, from `00:00` to `23:59`.
- `PHONE` is 10 digits, the first from `6` to `9`. It may have `+91-` or `0` in front.
- `WARD` is one letter `A` to `F`, a `-`, and a number from `1` to `99` with no leading zero.

**Write the function `check_log file`.** For every good line, in order, print `YYYY-MM-DD HH:MM XXXXXXdddd WARD`, where `dddd` are the last four digits of the phone. Then print `bad K`, where `K` is the number of lines that are not good. An empty line is not good.
