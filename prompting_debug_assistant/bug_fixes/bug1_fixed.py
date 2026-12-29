#!/usr/bin/python3
"""Print a small shopping receipt with a total."""


def receipt_total(items):
    """Return the sum of price * quantity for every item."""
    total = 0
    for name, price, quantity in items:
        total += price * quantity
    return round(total, 2)


if __name__ == "__main__":
    cart = [("bread", 1.20, 2), ("milk", 0.95, 3), ("coffee", 6.50, 1)]
    print("Total: {:.2f}".format(receipt_total(cart)))
