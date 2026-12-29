# Money comes and goes as a text in rupees, "15.50". Inside we count whole paise.


# 8.20 * 100 is 819.9999999999999 for the machine: the nearest whole paisa, never the one below.
def to_paise(rupees):
    return round(float(rupees) * 100)


def to_rupees(paise):
    return f"{paise / 100:.2f}"
