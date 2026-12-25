## Samasya

**Do files ko jodkar unke characters saaf karna aur ek mark ginna kaise karte hain?**

```text
Input               Output
2                   MORE CHAI PLEASE!
more chai please!   LESS OIL
less  oil           GOOD DAL!!
good dal!!          shouts: 3
```

Teeno notes order mein nikalte hain, double space ek ho jaata hai, letters bade ho jaate hain, aur teen `!` gine jaate hain.

## Samasya samjho

- Subah wali file pehle aati hai.
- Spaces squeeze karne se pehle digits hatte hain.
- `X` characters ginta hai, lines nahi.

> **Note:** `tr` sirf input stream padhta hai; wo file name nahi leta.

## Hal tak pahuncho

### Example 1: do words ke beech ek number

`bed 7 broken` lo. Digit hatane par `bed`, do spaces, `broken` bachta hai. Ab squeeze karne par ek space milta hai. Capital mein `BED BROKEN`. Agar pehle squeeze karte, to tab dono spaces akele the, aur baad mein do ka gap reh jaata.

**Kyun ye example?** filters ka order jawab badal deta hai.

### Brute force

Dono files par `read` wala loop chalao, har line ko Bash ke pattern replacement se badlo aur marks haath se jodo. Bahut code lagta hai aur bade box par slow hai.

### Optimal

`cat morning.txt evening.txt` ek stream banata hai. `tr -d '0-9'` digits hatata hai, `tr -s ' '` spaces squeeze karta hai, `tr 'a-z' 'A-Z'` capital karta hai. Ginti ke liye `tr -cd '!'` wo sab phenk deta hai jo `!` nahi hai, aur `wc -c` bache hue ko ginta hai. `$( )` wo number aakhri line mein rakhta hai.

## Code likho

Input padho, `clean_suggestions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `grep -c '!'` lagana, jo mark wali lines ki ginti deta hai, isliye `no!!` ek hi baar gina jaata hai.

**Ek filter, ek kaam, aur unhe sahi order mein lagao.**
