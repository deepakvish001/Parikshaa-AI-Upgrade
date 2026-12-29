# This is the file you change. server.py calls it for every request.
import json
import re
import sys
import threading
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from itertools import count

MOST_TRIES = 3


# Each judge says whether an answer is right. What the model wrote may be anything, and none of them may raise for it.
def exact(answer, check):
    return answer.strip() == check["want"]


def contains(answer, check):
    return all(part.lower() in answer.lower() for part in check["want"])


def number(answer, check):
    found = re.findall(r"-?\d[\d,]*(?:\.\d+)?", answer)
    # The last one: a sentence often counts other things first.
    return bool(found) and abs(float(found[-1].replace(",", "")) - check["want"]) <= check["within"]


def json_fields(answer, check):
    try:
        got = json.loads(answer)
    except ValueError:
        return False
    # Python takes True for 1, JSON does not.
    alike = lambda a, b: a == b and isinstance(a, bool) == isinstance(b, bool)
    return isinstance(got, dict) and all(field in got and alike(got[field], value) for field, value in check["want"].items())


JUDGES = {"exact": exact, "contains": contains, "number": number, "json": json_fields}


class Evals:
    def __init__(self, model, at_once):
        self.model = model
        self.at_once = at_once
        self.places = threading.Semaphore(at_once)  # of the server, not of a run: the model does not care who calls
        self.runs = {}  # id -> what POST /runs answered
        self.numbers = count(1)

    def ask(self, prompt, input):
        for _ in range(MOST_TRIES):
            try:
                return self.model(prompt, input)
            except Exception as error:
                print(f"{input}: {error}", file=sys.stderr)
        return None

    def judge(self, prompt, case):
        id, check = case["id"], case.get("check") or {}
        right = JUDGES.get(check.get("kind"))
        if right is None or "want" not in check:
            return {"id": id, "result": "error", "why": "bad_check"}
        with self.places:
            answer = self.ask(prompt, case["input"])
        if answer is None:
            return {"id": id, "result": "error", "why": "model_failed"}
        return {"id": id, "result": "pass" if right(answer, check) else "fail", "answer": answer}

    # POST /runs
    def run(self, prompt, cases):
        results = []
        for i in range(0, len(cases), self.at_once):
            with ThreadPoolExecutor(self.at_once) as pool:
                results += pool.map(lambda case: self.judge(prompt, case), cases[i:i + self.at_once])
        times = Counter(one["result"] for one in results)
        out = {"run": f"r{next(self.numbers)}", "passed": times["pass"], "failed": times["fail"], "errors": times["error"], "results": results}
        self.runs[out["run"]] = out
        return out

    # GET /runs/:id
    def get(self, id):
        return self.runs.get(id, {"error": "no_such_run"})

    # GET /compare?before=r1&after=r2
    def compare(self, before, after):
        if before not in self.runs or after not in self.runs:
            return {"error": "no_such_run"}
        # By the id of a case: the list may have grown or changed its order between the two runs.
        old, fresh = ({one["id"]: one["result"] == "pass" for one in self.runs[run]["results"]} for run in (before, after))
        out = {"better": [], "worse": [], "same": [], "only_before": [id for id in old if id not in fresh], "only_after": []}
        for id, good in fresh.items():
            kind = "only_after" if id not in old else "same" if old[id] == good else "better" if good else "worse"
            out[kind].append(id)
        return out
