# This is the file you change. server.py calls it for every question.
import sys
from concurrent.futures import ThreadPoolExecutor

MOST_TURNS = 6
MOST_TRIES = 3


class Agent:
    def __init__(self, model, tools):
        self.model = model
        self.tools = tools

    # POST /ask
    def ask(self, question):
        # Of this question alone: another one may be on its way at the same time.
        messages = [{"role": "user", "text": question}]
        turns = 0
        while True:
            turns += 1
            reply = self.model(messages)
            if "calls" not in reply:
                return {"answer": reply["say"], "turns": turns}
            if turns == MOST_TURNS:
                return {"answer": None, "stopped": "too_many_turns", "turns": turns}
            calls = reply["calls"][:1]
            messages.append({"role": "model", "calls": calls})
            with ThreadPoolExecutor(len(calls)) as pool:
                results = list(pool.map(self.run, calls))
            messages += [{"role": "tool", "id": call["id"], "result": result} for call, result in zip(calls, results)]

    # What the model is told about one call. It never raises: a mistake is a result too, and the model can mend it.
    def run(self, call):
        tool = self.tools.get(call["tool"])
        if tool is None:
            return {"error": "no_such_tool"}
        for arg, kind in tool["args"].items():
            if not isinstance(call["args"].get(arg), kind):
                return {"error": "bad_args", "arg": arg}
        for _ in range(MOST_TRIES if tool["safe"] else 1):
            try:
                return tool["run"](call["args"])
            except Exception as error:
                print(f"{call['tool']}: {error}", file=sys.stderr)
        return {"error": "tool_failed"}
