# This is the file you change. server.py calls it for every request.


class Cache:
    def __init__(self, size, ms, now, catalogue):
        self.size = size  # how many books it may keep
        self.ms = ms  # how long it may keep one
        self.now = now  # now() is the time in milliseconds; the checks move it
        self.catalogue = catalogue  # catalogue.read(id) and catalogue.write(id, title, shelf)

    # GET /books/:id. Gives the book, or None when there is none.
    def get(self, id):
        return self.catalogue.read(id)

    # PUT /books/:id. Gives the book as it is now.
    def change(self, id, title, shelf):
        return self.catalogue.write(id, title, shelf)
