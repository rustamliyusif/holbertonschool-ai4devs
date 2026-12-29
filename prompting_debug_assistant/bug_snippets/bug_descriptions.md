# Bug Descriptions

## Bug 1 – bug1.py
**Intended Behavior**: Add up price × quantity for every item in a cart and print `Total: 11.75`.
**Issue Type**: Syntax error
**Notes**: The `for` statement on line 8 has no colon at the end, so Python rejects the file before running any of it.

## Bug 2 – bug2.py
**Intended Behavior**: Print the median of five response times, which is 180 ms.
**Issue Type**: Logical error
**Notes**: The program runs without an error but prints 95 ms. The function takes the middle element of the list without sorting it first.

## Bug 3 – bug3.js
**Intended Behavior**: Print one shipping label per customer, including customers who have not entered an address.
**Issue Type**: Runtime exception
**Notes**: The first label prints, then the script crashes on Bob, who has no `address` property. Carol's label is never printed.

## Bug 4 – bug4.js
**Intended Behavior**: Take prices from a web form and report the cheapest (9.99), the most expensive (100) and the total (134.99).
**Issue Type**: Misuse of data types / library
**Notes**: Form values are strings. `+` joins them instead of adding, and `Array.prototype.sort()` without a comparator sorts as text.

## Bug 5 – bug5.c
**Intended Behavior**: Reverse the string `Holberton` and print `Reversed: [notrebloH]`.
**Issue Type**: Off-by-one / loop logic
**Notes**: It compiles with `-Wall -Wextra` and no warnings but prints an empty string. The loop starts by copying the null terminator to the front of the result.
