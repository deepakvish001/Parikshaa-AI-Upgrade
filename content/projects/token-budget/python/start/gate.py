# This is the file you change. server.py calls it for every request.


class Gate:
    def __init__(self, models, tokens_of, budgets, now):
        self.models = models  # models["large"] and models["small"], each with .price, .most and .ask(question)
        self.tokens_of = tokens_of  # tokens_of(question) is a number
        self.budgets = budgets  # budgets["fest"] is 500: paise for one day
        self.now = now  # now() is the time in milliseconds; the checks move it

    # POST /ask
    def ask(self, team, question):
        reply = self.models["large"].ask(question)
        return {"answer": reply["text"], "from": "large", "cost": 0, "left": self.budgets.get(team)}

    # GET /report
    def report(self):
        return {"day": "", "teams": []}
