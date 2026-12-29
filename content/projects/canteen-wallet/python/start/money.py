# Money comes and goes as a text in rupees, "15.50". Inside we count whole paise.


def to_paise(rupees):
    return int(float(rupees) * 100)


def to_rupees(paise):
    return f"{paise / 100:.2f}"
