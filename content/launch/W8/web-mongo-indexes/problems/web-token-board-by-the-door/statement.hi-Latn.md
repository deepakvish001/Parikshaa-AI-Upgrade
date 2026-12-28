Repair shop ke darwaze ke paas ek screen lagi hai: kaun sa token ready hai, aur kis shelf par. Wo din bhar **har 5 second** me server se dobara poochti hai. Ek job me technician ke lambe `notes` hote hain, aur aaj do chhoti values ke liye har ready job poora padha jaata hai.

**`board.js` dobara likho**: `prepare()` me index aur `board()` me sawaal. Jawab wahi rehna chahiye.

```json
{"_id": "K-0861", "token": 129, "status": "ready", "shelf": "B-7", "gadget": "Nokia 105", "notes": "Customer says it went off during a power cut. …"}
```

`GET /board` pehle **12** jobs deta hai jinka `status` `"ready"` hai, sabse chhota `token` pehle, sirf in do fields ke saath; kuch ready na ho to `[]`:

```json
[{"token": 100, "shelf": "A-1"}, {"token": 102, "shelf": "D-8"}]
```

`GET /meter` batata hai ki usse pehle wali request ka kharcha kitna tha. Tumhari limits:

| `/meter` me | Matlab | Aaj | Limit |
|---|---|---|---|
| `keys` | index ki kitni entries par wo chala | 60 | 20 |
| `looked` | kitne poore jobs usne nikaale | 60 | **0** |
| `sortInMemory` | database ko jama karke sort karna pada | `false` | `false` |

- Kinhi do ready jobs ka token ek jaisa nahi hota, aur har ek ki shelf hoti hai.
- `POST /jobs/K-0861/shelf` `{"shelf": "D-9"}` ke saath job ko ready banata hai, `POST /jobs/K-0861/given` use hata deta hai. Agle `GET /board` me ye dikhna chahiye.
- `find` se poocho, `aggregate` se nahi: aggregation ke liye hamara practice database ye bachat nahi dikhata.
- `prepare()` har start par chalta hai. Baaki files taiyaar hain.
