# This is the file you change. server.py calls it for every question.


class Agent:
    def __init__(self, model, tools):
        self.model = model  # model(messages) is {"say"} or {"calls": [{"id", "tool", "args"}, ...]}
        self.tools = tools  # tools["fee_due"] is {"args": {"roll": int}, "safe", "run"}; run(args) gives its result

    # POST /ask
    def ask(self, question):
        messages = [{"role": "user", "text": question}]
        reply = self.model(messages)
        # It may want a tool first. Then there is nothing to say yet.
        return {"answer": reply.get("say", "Let me look that up."), "turns": 1}
