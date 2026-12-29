**`indexes.js` me `prepare(db)` likho** taaki repair shop ki paanch slow screens (`screens.js` me taiyaar) sirf **teen** indexes se fast ho jaayein, `_id_` gine bina. Ye har start par chalta hai; tab 900 jobs ho chuke hote hain. Har field me ek seedhi value hai.

| Screen | Kya maangti hai |
|---|---|
| `/queue` | ek `branch`, `status` waiting ya in work; `promised` se, sabse pehla pehle; 20 jobs |
| `/numbers` | ek `branch`; sirf field `status`, ye ginne ke liye ki har ek me kitne hain |
| `/book` | ek `technician`; `takenOn` se, sabse naya pehle; 10 jobs |
| `/month` | ek `technician`, `takenOn` ek din se doosre din tak; sirf field `bill`, jodne ke liye |
| `/dear` | saare jobs; `brand` se A to Z, har brand me sabse bada `bill` pehle; 25 jobs |

`GET /meter` batata hai ki usse pehle wali screen ka kharcha kitna tha: kitne documents dekhe (`looked`), index ki kitni `keys` padhi, aur `sortedInMemory`. Koi screen memory me sort nahi kar sakti, aur limits ye hain:

| Screen | `looked` | `keys` |
|---|---|---|
| `/queue` | 20 | 100 |
| `/numbers` | 0 | 320 |
| `/book` | 10 | 20 |
| `/month` | 0 | 80 |
| `/dear` | 25 | 30 |

`GET /indexes` tumhare indexes dikhata hai. Teen ke ek se zyada sets sahi hain.
