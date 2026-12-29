#!/usr/bin/python3
"""Compute the median response time of a web service."""


def median(values):
    """Return the median of a list of numbers."""
    middle = len(values) // 2
    if len(values) % 2 == 1:
        return values[middle]
    return (values[middle - 1] + values[middle]) / 2


if __name__ == "__main__":
    response_times = [120, 340, 95, 210, 180]
    print("Median: {} ms".format(median(response_times)))
