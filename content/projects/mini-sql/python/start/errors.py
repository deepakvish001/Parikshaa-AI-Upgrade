# A query we cannot answer. It is finished: raise it from anywhere, and the server answers 400 with these three.


class QueryError(Exception):
    """`at` is the place of the word in the query, 1 for the first letter. `word` is as it was typed."""

    def __init__(self, error, at, word):
        super().__init__(f"{error} at {at}: {word}")
        self.error = error
        self.at = at
        self.word = word
