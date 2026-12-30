# The server calls these for every request. What is behind them is yours: tables, rules, more files.


class Seating:
    def __init__(self, db, printer):
        self.db = db  # db.run(sql, *values) and db.all(sql, *values)
        self.printer = printer  # printer.print_slips([{"student", "room", "seat"}, ...])

    # Called once, when the server starts.
    def open(self):
        pass

    # POST /rooms
    def add_room(self, room, floor, rows, columns):
        return {"error": "not_written_yet"}

    # POST /students. Each is {"student", "subject", "ground"}.
    def add_students(self, students):
        return {"error": "not_written_yet"}

    # POST /seating
    def seat_all(self):
        return {"error": "not_written_yet"}

    # GET /seating
    def plan(self):
        return {"seats": [], "without": []}

    # POST /rooms/:room/close
    def close_room(self, room):
        return {"error": "not_written_yet"}
