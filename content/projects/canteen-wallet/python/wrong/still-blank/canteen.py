# The wallet itself. server.py calls it for every request.
import threading

from money import to_paise, to_rupees


class Canteen:
    def __init__(self, log):
        self.log = log  # log(text): every tap on Buy is written down
        self.menu = {}  # item -> its price today, in paise
        self.balances = {}  # student -> paise
        self.sales = {}  # id -> {"sale", "student", "item", "count", "paid", "refunded"}
        self.taps = {}  # tap -> the answer it got
        # Requests run in threads at the same time: one at a time looks at the money and changes it.
        self.lock = threading.Lock()

    def balance(self, student):
        return self.balances.get(student, 0)

    # POST /menu
    def set_price(self, item, price):
        self.menu[item] = to_paise(price)
        return {"item": item, "price": to_rupees(self.menu[item])}

    # POST /topups
    def top_up(self, student, amount):
        with self.lock:
            self.balances[student] = self.balance(student) + to_paise(amount)
            return {"student": student, "balance": to_rupees(self.balance(student))}

    # POST /sales
    def buy(self, student, item, count, tap):
        if item not in self.menu:
            return {"error": "no_such_item"}
        # The printer is slow, so not under the lock.
        self.log(f"{student} taps {tap}: {count} {item}")
        with self.lock:
            if tap in self.taps:
                return self.taps[tap]
            paid = self.menu[item] * count
            if self.balance(student) < paid:
                return {"error": "too_little_money"}
            self.balances[student] = self.balance(student) - paid
            sale = f"s{len(self.sales) + 1}"
            self.sales[sale] = {"sale": sale, "student": student, "item": item, "count": count, "paid": paid, "refunded": False}
            answer = {"sale": sale, "paid": to_rupees(paid), "balance": to_rupees(self.balance(student))}
            self.taps[tap] = answer
            return answer

    # POST /sales/:id/refund
    def refund(self, id):
        with self.lock:
            sale = self.sales.get(id)
            if sale is None:
                return {"error": "no_such_sale"}
            if sale["refunded"]:
                return {"error": "already_refunded"}
            # What was paid then. The menu only knows the price of today.
            back = sale["paid"]
            sale["refunded"] = True
            self.balances[sale["student"]] = self.balance(sale["student"]) + back
            return {"sale": id, "back": to_rupees(back), "balance": to_rupees(self.balance(sale["student"]))}

    # What was sold and not given back.
    def kept(self):
        return [s for s in list(self.sales.values()) if not s["refunded"]]

    # GET /students/:name
    def student(self, name):
        sales = [s for s in self.kept() if s["student"] == name]
        if not sales:
            return None
        return {
            "student": name,
            "balance": to_rupees(self.balance(name)),
            "spent": to_rupees(sum(s["paid"] for s in sales)),
            "sales": [{"sale": s["sale"], "item": s["item"], "count": s["count"], "paid": to_rupees(s["paid"])} for s in sales],
        }

    # GET /day
    def day(self):
        return {"total": to_rupees(sum(s["paid"] for s in self.kept()))}
