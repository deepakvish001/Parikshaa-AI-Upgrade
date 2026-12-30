# The live matches. server.py calls this for every request, one at a time.

TICK = 10 * 60_000


class Live:
    def __init__(self, every, draw):
        self.every = every  # stop = every(ms, work)
        self.draw = draw  # draw(name) is a fan card, a text
        self.matches = {}  # name -> {"events", "hears", "minutes"}
        self.cards = {}  # name of a fan -> the card

    # POST /matches
    def open(self, name):
        if name in self.matches:
            return {"error": "match_exists"}
        match = self.matches[name] = {"events": [], "hears": [], "minutes": 0}

        def tick():
            match["minutes"] += 10
            self.tell(match, f"{match['minutes']} minutes")

        self.every(TICK, tick)
        return {"match": name}

    # Writes an event down and rings every phone that follows the match.
    def tell(self, match, text):
        event = {"n": len(match["events"]) + 1, "text": text}
        match["events"].append(event)
        for hear in match["hears"]:
            hear(event)
        return event

    # POST /matches/:name/events
    def say(self, name, text):
        match = self.matches.get(name)
        return {"error": "no_such_match"} if match is None else self.tell(match, text)

    # GET /matches/:name/events?after=
    def events(self, name, after):
        match = self.matches.get(name)
        if match is None:
            return {"error": "no_such_match"}
        return {"events": [e for e in match["events"] if e["n"] > after], "missed": 0}

    # POST /matches/:name/phones. `phone` has a name, and send(text), which is False if the phone is gone.
    def join(self, name, phone):
        match = self.matches.get(name)
        if match is None:
            return {"error": "no_such_match"}
        match["hears"].append(lambda event: phone.send(event["text"]))
        return {}

    # DELETE /matches/:name/phones/:phone
    def leave(self, name, phone):
        match = self.matches.get(name)
        if match is None:
            return {"error": "no_such_match"}
        match["hears"] = [hear for hear in match["hears"] if hear != phone.send]
        return {}

    # GET /cards/:name
    def card(self, name):
        if name not in self.cards:
            self.cards[name] = self.draw(name)
        return {"card": self.cards[name]}

    # DELETE /matches/:name
    def close(self, name):
        return {"error": "no_such_match"} if self.matches.pop(name, None) is None else {}
