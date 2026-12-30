# This is the file you change. server.py calls it for every request.
import re

from words import words_of

LONGEST_PIECE = 30
MOST_PIECES = 3
MOST_WORDS = 50

NOT_IN_NOTES = {"answer": None, "sources": [], "reason": "not_in_notes"}


def cut(text):
    for paragraph in re.split(r"\n\s*\n", text):
        words = paragraph.split()
        for i in range(0, len(words), LONGEST_PIECE):
            yield " ".join(words[i:i + LONGEST_PIECE])


class Notes:
    def __init__(self, model):
        self.model = model
        self.notes = {}  # name -> its pieces, each {"id", "text"}

    # PUT /notes/:name
    def put(self, name, text):
        pieces = [{"id": f"{name}#{n}", "text": piece} for n, piece in enumerate(cut(text), 1)]
        # All pieces of a note live and go together, so none of the old text is left behind.
        self.notes[name] = pieces
        return {"note": name, "pieces": pieces}

    # GET /notes/:name
    def get(self, name):
        if name not in self.notes:
            return {"error": "no_such_note"}
        return {"note": name, "pieces": self.notes[name]}

    # The pieces worth showing to the model, the best first.
    def choose(self, question):
        asked = set(words_of(question))
        ranked = []
        for _, pieces in sorted(self.notes.items()):
            for piece in pieces:
                score = len(asked.intersection(words_of(piece["text"])))
                if score > 0:
                    ranked.append((score, piece))
        # They stand in the order of names and of the text: sort keeps that order between equal scores.
        ranked.sort(key=lambda one: -one[0])
        chosen, room = [], MOST_WORDS
        for _, piece in ranked:
            length = len(piece["text"].split())
            if len(chosen) < MOST_PIECES and length <= room:
                chosen.append(piece)
                room -= length
        return chosen

    # POST /ask
    def ask(self, question):
        pieces = self.choose(question)
        if not pieces:
            return NOT_IN_NOTES
        given = {piece["id"] for piece in pieces}
        # Text of a note goes only where the model takes it as text, never beside the question.
        messages = [{"role": "user", "text": "\n".join([question] + [piece["text"] for piece in pieces])}]
        messages += [{"role": "note", "id": piece["id"], "text": piece["text"]} for piece in pieces]
        for _ in range(2):
            reply = self.model(messages)
            if reply["answer"] is None:
                break
            if reply["sources"] and given.issuperset(reply["sources"]):
                return {"answer": reply["answer"], "sources": reply["sources"]}
            messages.append({"role": "again", "text": "Name the pieces you used, by their id, and only pieces you were given."})
        return NOT_IN_NOTES
