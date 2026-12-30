# A phone that follows matches. It is finished.


class Phone:
    def __init__(self, name):
        self.name = name
        self.heard = []
        self.on = True
        self.buffer = bytearray(2048)  # every open connection has one

    def send(self, text):
        """Rings with this text. False if the phone is gone: its battery is empty, or it is under a tunnel."""
        if not self.on:
            return False
        self.heard.append(text)
        return True
