# Bug Reports

In each resolution, "AI suggestion" is the assistant's first proposed fix. "Manual" is what was added or checked afterwards because of test results, not because the first suggestion included it. The assistant (Claude) also ran those tests.

## Bug Report – bug1.py
- **Summary**: The receipt script did not start and reported `SyntaxError: expected ':'`.
- **Root Cause**: The `for` statement on line 8 had no colon.
- **Resolution**: AI suggestion: add the colon. Manual: an empty cart and a rounding case were tested, and no further change was needed.
- **Lesson Learned**: Read the line and caret in a syntax error first. They often point straight at the problem.

Before:
```python
for name, price, quantity in items
    total += price * quantity
```
After:
```python
for name, price, quantity in items:
    total += price * quantity
```

## Bug Report – bug2.py
- **Summary**: The median of five response times was printed as 95 ms instead of 180 ms, with no error.
- **Root Cause**: The function indexed the middle of an unsorted list.
- **Resolution**: AI suggestion: sort a copy of the list first. Manual: testing an empty list exposed an `IndexError`, so a `ValueError` check was added.
- **Lesson Learned**: A program that runs is not necessarily correct. Compare the output with a value worked out by hand.

Before:
```python
middle = len(values) // 2
if len(values) % 2 == 1:
    return values[middle]
```
After:
```python
if not values:
    raise ValueError("median of an empty list is undefined")
ordered = sorted(values)
middle = len(ordered) // 2
if len(ordered) % 2 == 1:
    return ordered[middle]
```

## Bug Report – bug3.js
- **Summary**: The label script crashed on the second customer with a `TypeError`.
- **Root Cause**: The code assumed every customer has an `address` object.
- **Resolution**: AI suggestion: optional chaining. Manual: running it showed `Bob - undefined`, so the fallback text `ADDRESS MISSING` was added.
- **Lesson Learned**: Stopping an exception is only half a fix. Decide what the program should do when data is missing.

Before:
```js
const city = customer.address.city.toUpperCase();
```
After:
```js
const city = customer.address?.city?.toUpperCase() ?? 'ADDRESS MISSING';
```

## Bug Report – bug4.js
- **Summary**: The price summary showed a total of `'0251009.99'` and swapped the cheapest and most expensive prices.
- **Root Cause**: Form values are strings, so `+` joined them and the default `sort()` compared them as text.
- **Resolution**: AI suggestion: convert with `Number()` and sort with a numeric comparator. Manual: testing a blank field showed that `Number('')` is 0, so validation was added. The total is also rounded to two decimals.
- **Lesson Learned**: Convert and validate input where it enters the program, and check a library function's defaults.

Before:
```js
const sorted = [...prices].sort();
const total = prices.reduce((sum, price) => sum + price, 0);
```
After:
```js
const sorted = prices.map(toPrice).sort((a, b) => a - b);
const total = sorted.reduce((sum, price) => sum + price, 0);
```

## Bug Report – bug5.c
- **Summary**: The reversed string was printed as empty, although the program compiled without warnings.
- **Root Cause**: The first loop pass copied the null terminator from `src[len]` into `dest[0]`.
- **Resolution**: AI suggestion: use `i < len` and `src[len - 1 - i]`. Manual: the fixed-size buffer was checked with long input in mind, so a size parameter and an error return were added.
- **Lesson Learned**: For a string of length `len`, the last character is at `len - 1`. Work through the first and last loop passes by hand.

Before:
```c
for (i = 0; i <= len; i++)
	dest[i] = src[len - i];
```
After:
```c
for (i = 0; i < len; i++)
	dest[i] = src[len - 1 - i];
```
