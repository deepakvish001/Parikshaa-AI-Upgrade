# This is the file you change. server.py calls it for every request.


class Notes:
    def __init__(self, model):
        self.model = model  # model(messages) is {"answer", "sources"}
        self.notes = {}  # name -> its pieces, each {"id", "text"}

    # PUT /notes/:name
    def put(self, name, text):
        pieces = [{"id": f"{name}#1", "text": text}]
        self.notes[name] = pieces
        return {"note": name, "pieces": pieces}

    # GET /notes/:name
    def get(self, name):
        if name not in self.notes:
            return {"error": "no_such_note"}
        return {"note": name, "pieces": self.notes[name]}

    # POST /ask
    def ask(self, question):
        everything = "\n".join(piece["text"] for pieces in self.notes.values() for piece in pieces)
        reply = self.model([{"role": "user", "text": f"{question}\n{everything}"}])
        return {"answer": reply["answer"], "sources": []}
