## Samasya

**Har event ke baad sender ko jawab ka kitna intezaar karna chahiye?**

```text
Input        Output
6            1000.000000
once 200     1175.000000
once 800     2350.000000
timeout      2350.000000
again 3000   1653.125000
once 900     3306.250000
timeout
```

800 wala jawab smooth 200 se bahut door hai, isliye jhool 225 ho jaata hai aur intezaar 1175 tak badhta hai.

## Samasya samjho

- Jhool bada to intezaar lamba, chahe jawab average mein jaldi aate hon.
- `rto` limits lagne ke baad rakha jaata hai; timeout usi rakhi hui value ko double karta hai.
- Pehla seekha hua jawab timeouts ke baad bhi aa sakta hai.

> **Note:** Ye naam aur numbers 1/8, 1/4 aur 4 RFC 6298 mein hain. Wahan 60 seconds upar ki sabse chhoti allowed limit hai, aur kai systems ek second se kam ka floor rakhte hain. Linux par `ss -ti` har connection ka `rto` aur `rtt` dikhata hai.

## Hal tak pahuncho

### Example 1: dheema raasta jo tez ho gaya

`once 1600` se `srtt` 1600, `rttvar` 800, intezaar 4800. Timeout use 9600 karta hai. `once 800`: jhool 600 + 200 = 800, phir `srtt` = 1400 + 100 = 1500, aur intezaar 4700. Double hona gayab.

**Kyun ye example?** Isme dikhta hai ki timeout sirf intezaar badalta hai, aur agla seekha hua jawab use naye sire se nikalta hai.

### Brute force

Har sawaal par poora log phir chalana sahi hai, par 40,000 events par lagbhag 800 million steps lagte hain.

### Optimal

`srtt`, `rttvar` aur `rto` rakho. Seekha hua jawab purane `srtt` se jhool badalta hai, phir `srtt`, phir dono limits ke saath `rto`. Timeout `rto` ko double karke 60000 par kaat deta hai. `again` wala jawab turant return karta hai.

## Code likho

Ek `WaitTimer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `srtt` ko pehle badal dena. Tab jhool aise point se naapa jaata hai jo jawab ki taraf pehle hi khisak chuka hai, aur kam aata hai.

**Saaf jawabon se seekho, aur jawab na aaye to sabr rakho.**
