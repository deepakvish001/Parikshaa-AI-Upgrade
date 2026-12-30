# This is the file you change. server.py calls it for every request.
from steps import FIRST, NEXT  # a parcel begins with FIRST; NEXT[state] is the list of states that may follow


class Parcels:
    def __init__(self, store):
        self.store = store  # store.add(scan) and store.of(parcel)

    # POST /scans. `scan` is {"scan", "parcel", "state", "place", "at"}. Gives {"parcel", "state"} or {"error"}.
    def take(self, scan):
        self.store.add(scan)
        return {"parcel": scan["parcel"], "state": scan["state"]}

    # GET /parcels/:id. Gives {"parcel", "state", "history", "refused"} or {"error"}.
    def page(self, parcel):
        scans = self.store.of(parcel)
        return {
            "parcel": parcel,
            "state": scans[-1]["state"] if scans else None,
            "history": [{"state": s["state"], "place": s["place"], "at": s["at"]} for s in scans],
            "refused": [],
        }
