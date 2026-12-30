# The live matches. server.py calls this for every request, one at a time.
from collections import deque

TICK = 10 * 60_000
EVENTS_KEPT = 100
CARDS_KEPT = 50


class Live:
    def __init__(self, every, draw):
        self.every = every  # stop = every(ms, work)
        self.draw = draw  # draw(name) is a fan card, a text
        self.matches = {}  # name -> {"events", "said", "phones", "minutes", "stop"}
        self.cards = {}  # name of a fan -> the card, the one asked for last at the end

    # POST /matches
    def open(self, name):
        if name in self.matches:
            return {"error": "match_exists"}
        # `said` counts all events there were: the list knows only the last ones.
        match = self.matches[name] = {"events": deque(maxlen=EVENTS_KEPT), "said": 0, "phones": set(), "minutes": 0}

        def tick():
            match["minutes"] += 10
            self.tell(match, f"{match['minutes']} minutes")

        # The clock holds this function and the function holds the match, until somebody calls stop.
        match["stop"] = self.every(TICK, tick)
        return {"match": name}

    # Writes an event down and rings every phone that follows the match.
    def tell(self, match, text):
        match["said"] += 1
        event = {"n": match["said"], "text": text}
        match["events"].append(event)
        for phone in list(match["phones"]):
            # Many phones go without a word. This is the only moment in which we learn of it.
            if not phone.send(text):
                match["phones"].discard(phone)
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
        gone = match["said"] - len(match["events"])
        return {"events": [e for e in match["events"] if e["n"] > after], "missed": max(0, gone - after)}

    # POST /matches/:name/phones. `phone` has a name, and send(text), which is False if the phone is gone.
    def join(self, name, phone):
        match = self.matches.get(name)
        if match is None:
            return {"error": "no_such_match"}
        # The phone itself, not a function made around it: so it is there once, and can be found again when it leaves.
        match["phones"].add(type("Wrapped", (), {"send": staticmethod(lambda text: phone.send(text))}))
        return {}

    # DELETE /matches/:name/phones/:phone
    def leave(self, name, phone):
        match = self.matches.get(name)
        if match is None:
            return {"error": "no_such_match"}
        match["phones"].discard(phone)
        return {}

    # GET /cards/:name
    def card(self, name):
        # Out and in again: so it moves to the end, and the one at the front is the one nobody has asked for the longest.
        card = self.cards.pop(name, None) or self.draw(name)
        self.cards[name] = card
        if len(self.cards) > CARDS_KEPT:
            del self.cards[next(iter(self.cards))]
        return {"card": card}

    # DELETE /matches/:name
    def close(self, name):
        match = self.matches.pop(name, None)
        if match is None:
            return {"error": "no_such_match"}
        match["stop"]()
        return {}
