#!/usr/bin/python3
"""Compute the median response time of a web service."""


def median(values):
    """Return the median of a non-empty list of numbers."""
    if not values:
        raise ValueError("median of an empty list is undefined")
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2


if __name__ == "__main__":
    response_times = [120, 340, 95, 210, 180]
    print("Median: {} ms".format(median(response_times)))
