# This is the file you change. server.py calls it for every request.


class Evals:
    def __init__(self, model, at_once):
        self.model = model  # model(prompt, input) is a text
        self.at_once = at_once  # how many calls the model takes at one time
        self.runs = {}  # id -> what POST /runs answered

    # POST /runs
    def run(self, prompt, cases):
        results = []
        for case in cases:
            answer = self.model(prompt, case["input"])
            results.append({"id": case["id"], "result": "pass" if answer == case["check"]["want"] else "fail", "answer": answer})
        out = {"run": f"r{len(self.runs) + 1}", "passed": 0, "failed": 0, "errors": 0, "results": results}
        self.runs[out["run"]] = out
        return out

    # GET /runs/:id
    def get(self, id):
        return self.runs.get(id, {"error": "no_such_run"})

    # GET /compare?before=r1&after=r2
    def compare(self, before, after):
        return {"better": [], "worse": [], "same": [], "only_before": [], "only_after": []}
