# This is the file you change. server.py calls it for every request.
import sys
import threading
from collections import Counter
from datetime import datetime, timedelta, timezone

INDIA = timezone(timedelta(hours=5, minutes=30))


def same(question):
    return " ".join(question.lower().split())


# What a team did on one day.
class Page:
    def __init__(self, budget):
        self.budget = budget
        self.spent = 0
        self.held = 0
        self.known = {}  # question -> answer
        self.times = Counter()

    @property
    def left(self):
        return self.budget - self.spent - self.held


class Gate:
    def __init__(self, models, tokens_of, budgets, now):
        self.models = models
        self.tokens_of = tokens_of
        self.budgets = budgets
        self.now = now
        self.day = None
        self.pages = {}
        # Held for the looks and the changes, never while a model is asked.
        self.lock = threading.Lock()

    def today(self):
        return datetime.fromtimestamp(self.now() / 1000, INDIA).date().isoformat()

    # Yesterday's pages are dropped, but a call that is still running keeps the page it began on.
    def page(self, team):
        day = self.today()
        if day != self.day:
            self.day, self.pages = day, {}
        if team not in self.pages:
            self.pages[team] = Page(self.budgets[team])
        return self.pages[team]

    # POST /ask
    def ask(self, team, question):
        if team not in self.budgets:
            return {"error": "no_such_team"}
        with self.lock:
            page = self.page(team)
            # An answer we have costs nothing, so it does not matter how much is left.
            if same(question) in page.known and (self.tokens_of(question) + self.models["small"].most) * self.models["small"].price <= page.left:
                page.times["cache"] += 1
                return {"answer": page.known[same(question)], "from": "cache", "cost": 0, "left": page.left}
            for name, model in self.models.items():
                hold = (self.tokens_of(question) + model.most) * model.price
                if hold <= page.left:
                    break
            else:
                page.times["refused"] += 1
                return {"error": "over_budget", "left": page.left}
            # Held before the call, so that whoever asks while it runs sees less money.
            page.held += hold
        try:
            reply = model.ask(question)
        except Exception as error:
            print(f"{name}: {error}", file=sys.stderr)
            with self.lock:
                page.held -= hold
                page.times["failed"] += 1
                return {"error": "model_failed", "left": page.left}
        with self.lock:
            page.held -= hold
            cost = reply["tokens"] * model.price
            page.spent += cost
            page.times[name] += 1
            page.known[same(question)] = reply["text"]
            return {"answer": reply["text"], "from": name, "cost": cost, "left": page.left}

    # GET /report
    def report(self):
        with self.lock:
            teams = []
            for team in sorted(self.budgets):
                page = self.page(team)
                kinds = {kind: page.times[kind] for kind in ("large", "small", "cache", "failed", "refused")}
                teams.append({"team": team, "spent": page.spent, "left": page.left, **kinds})
            return {"day": self.today(), "teams": teams}
