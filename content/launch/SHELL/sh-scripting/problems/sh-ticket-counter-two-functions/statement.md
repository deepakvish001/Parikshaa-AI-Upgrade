A ticket counter gets requests, each with a train number and a distance in km.

**Write two Bash functions.**

- `valid_train no` prints nothing. It **returns status `0`** if `no` is exactly five digits and the first digit is not `0`, else status `1`.
- `fare km` **prints** the fare. The fare is `30` rupees plus `2` rupees for every km. A journey shorter than `50` km is charged as `50` km.

The script around them numbers the requests with its own variable `i`. For request `i` it prints `i no fare`, or `i no INVALID` if the number is not valid. At the end it prints `TOTAL` and the sum of all fares.
