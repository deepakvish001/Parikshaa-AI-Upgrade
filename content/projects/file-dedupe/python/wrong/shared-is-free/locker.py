# This is the file you change. server.py calls it for every request.
import hashlib
import threading
from collections import Counter, defaultdict


class Locker:
    def __init__(self, disk, quota):
        self.disk = disk
        self.quota = quota
        self.students = defaultdict(dict)  # student -> name -> {"key", "size"}
        self.uses = Counter()  # key -> how many names point at this content
        self.coming = {}  # key -> the bytes of an upload that is not on the disk yet
        self.on_disk = set()  # the keys the disk has
        # Requests run in threads at the same time. This lock is for the names and the counts, and never held while the disk works.
        self.lock = threading.Lock()
        self.busy = defaultdict(threading.Lock)  # key -> the lock for work on this one content

    def used(self, student):
        return sum(file["size"] for file in self.students[student].values())

    # Makes the disk agree with the count. Work on one content goes one after another, so a slow clearing never meets a new writing.
    def settle(self, key):
        with self.lock:
            busy = self.busy[key]
        with busy:
            with self.lock:
                wanted = self.uses[key] > 0
                data = self.coming.get(key)
            if wanted and key not in self.on_disk:
                self.disk.write(key, data)
                self.on_disk.add(key)
            if not wanted and key in self.on_disk:
                self.disk.remove(key)
                self.on_disk.discard(key)
            with self.lock:
                # Asked again: while the disk was clearing, a new upload may have come.
                if key in self.on_disk or self.uses[key] == 0:
                    self.coming.pop(key, None)

    # PUT /files/:student/:name
    def put(self, student, name, data):
        key = hashlib.sha256(data).hexdigest()
        with self.lock:
            names = self.students[student]
            old = names.get(name)
            if not self.uses[key] and self.used(student) - (old["size"] if old else 0) + len(data) > self.quota:
                return {"error": "over_quota"}
            # The names and the counts change together, under the lock. The disk follows.
            names[name] = {"key": key, "size": len(data)}
            self.coming[key] = data
            self.uses[key] += 1
            if old:
                self.uses[old["key"]] -= 1
        self.settle(key)
        if old:
            self.settle(old["key"])
        return {"made": old is None}

    # GET /files/:student/:name
    def get(self, student, name):
        with self.lock:
            file = self.students[student].get(name)
            if file is None:
                return {"error": "no_such_file"}
            key = file["key"]
            return {"data": self.coming[key] if key in self.coming else self.disk.read(key)}

    # DELETE /files/:student/:name
    def remove(self, student, name):
        with self.lock:
            file = self.students[student].pop(name, None)
            if file is None:
                return {"error": "no_such_file"}
            self.uses[file["key"]] -= 1
        self.settle(file["key"])
        return {}

    # GET /students/:student
    def page(self, student):
        with self.lock:
            files = [{"name": name, "size": file["size"]} for name, file in sorted(self.students[student].items())]
            return {"student": student, "used": self.used(student), "quota": self.quota, "files": files}
