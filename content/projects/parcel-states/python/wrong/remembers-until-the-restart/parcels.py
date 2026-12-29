# This is the file you change. server.py calls it for every request.
import threading
from operator import itemgetter

from steps import FIRST, NEXT


# The road of a parcel, worked out from all its scans. Nothing is decided when a scan comes in,
# because the scan that would explain it may still be on its way.
def road(scans):
    once = {}
    for scan in scans:
        once[len(once)] = scan

    now = None
    history = []
    refused = []
    # The sort is stable: two scans of the same minute stay in the order in which they came.
    for scan in sorted(once.values(), key=itemgetter("at")):
        allowed = [FIRST] if now is None else NEXT[now]
        if scan["state"] in allowed:
            history.append({"state": scan["state"], "place": scan["place"], "at": scan["at"]})
            now = scan["state"]
        else:
            refused.append({"scan": scan["scan"], "state": scan["state"], "after": now})
    return {"state": now, "history": history, "refused": refused}


class Parcels:
    def __init__(self, store):
        self.store = store
        self.seen = set()
        self.lock = threading.Lock()

    # POST /scans. `scan` is {"scan", "parcel", "state", "place", "at"}.
    def take(self, scan):
        if scan["state"] not in NEXT:
            return {"error": "no_such_state"}
        # A scan that comes twice is written twice. The reading counts it once, so nobody has to be faster than the other.
        with self.lock:
            new = scan["scan"] not in self.seen
            self.seen.add(scan["scan"])
        if new:
            self.store.add(scan)
        return {"parcel": scan["parcel"], "state": road(self.store.of(scan["parcel"]))["state"]}

    # GET /parcels/:id
    def page(self, parcel):
        scans = self.store.of(parcel)
        if not scans:
            return {"error": "no_such_parcel"}
        return {"parcel": parcel, **road(scans)}
