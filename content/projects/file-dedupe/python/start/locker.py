# This is the file you change. server.py calls it for every request.


class Locker:
    def __init__(self, disk, quota):
        self.disk = disk  # disk.write(key, data), disk.remove(key), and disk.read(key) at once
        self.quota = quota  # how many bytes one student may have

    # PUT /files/:student/:name. `data` is the body as it came (bytes). Gives {"made": True}, "made": False for a name that was there, or {"error"}.
    def put(self, student, name, data):
        self.disk.write(f"{student}/{name}", data)
        return {"made": True}

    # GET /files/:student/:name. Gives {"data"} or {"error"}.
    def get(self, student, name):
        data = self.disk.read(f"{student}/{name}")
        return {"error": "no_such_file"} if data is None else {"data": data}

    # DELETE /files/:student/:name. Gives {} or {"error"}.
    def remove(self, student, name):
        return {"error": "no_such_file"}

    # GET /students/:student. Gives {"student", "used", "quota", "files": [{"name", "size"}]}.
    def page(self, student):
        return {"student": student, "used": 0, "quota": self.quota, "files": []}
