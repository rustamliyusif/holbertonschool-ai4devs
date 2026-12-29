# AI Debug Log

AI assistant used: Claude, working in a terminal session where it could run the code. Errors and outputs are the real ones. Long absolute paths and Node's internal stack frames are trimmed.

## Bug 1 – bug1.py
**Prompt Used**: "Running `bug1.py` gives `File "bug1.py", line 8 / for name, price, quantity in items / SyntaxError: expected ':'`. It should print the cart total. What is wrong?"
**AI Diagnosis**: The `for` statement on line 8 is missing its closing colon. Python cannot parse the file, so nothing runs.
**Suggested Fix**: Write `for name, price, quantity in items:`.
**Alternative Fixes Tested**: Replacing the loop with `sum(p * q for _, p, q in items)`. It gives the same total, 11.75, but rewrites working code to fix one character.
**Result**: Fixed with the colon only. Output: `Total: 11.75`.

## Bug 2 – bug2.py
**Prompt Used**: "`bug2.py` runs with no error but prints `Median: 95 ms` for `[120, 340, 95, 210, 180]`. I expect 180. Why?"
**AI Diagnosis**: The function returns the element in the middle position of the original list. A median needs the values in sorted order first.
**Suggested Fix**: Add `values = sorted(values)` before computing the middle index.
**Alternative Fixes Tested**: `values.sort()` gives the right median but reorders the caller's list. `statistics.median()` also returns 180 and is a good choice in production code.
**Result**: The first fix printed 180 but still failed on an empty list with `IndexError: list index out of range`. The final version also raises a clear `ValueError` for empty input.

## Bug 3 – bug3.js
**Prompt Used**: "`bug3.js` prints `Alice - BAKU` and then stops with `TypeError: Cannot read properties of undefined (reading 'city') at shippingLabel (bug3.js:5:33)`. Every customer should get a label. How do I fix it?"
**AI Diagnosis**: Bob has no `address`, so `customer.address` is `undefined` and reading `.city` from it throws. The loop stops there.
**Suggested Fix**: Use optional chaining: `customer.address?.city?.toUpperCase()`.
**Alternative Fixes Tested**: Optional chaining alone stops the crash but prints `Bob - undefined`. Using `?.` only after `address`, with a fallback, handles Bob but still throws for `address: {}`.
**Result**: Fixed with `?.` at both levels plus `?? 'ADDRESS MISSING'`. All three labels print.

## Bug 4 – bug4.js
**Prompt Used**: "`bug4.js` prints `{ cheapest: '100', mostExpensive: '9.99', total: '0251009.99' }` for the form values `['25', '100', '9.99']`. The total should be 134.99. What is happening?"
**AI Diagnosis**: The values are strings. `0 + '25'` becomes `'025'`, so the total is joined text. `sort()` also compares as text, which puts `'100'` before `'25'` and `'9.99'`.
**Suggested Fix**: Convert the values with `Number()` and sort with `(a, b) => a - b`.
**Alternative Fixes Tested**: `parseInt()` turns 9.99 into 9 and loses the cents. Converting to numbers but keeping the plain `sort()` still gives `[100, 25, 9.99]`.
**Result**: The conversion and comparator fixed the original case. Testing also showed that `Number('')` is 0, so a blank field would count as a free item. The final version rejects blank and non-numeric values.

## Bug 5 – bug5.c
**Prompt Used**: "`bug5.c` compiles with `gcc -Wall -Wextra` without warnings, but prints `Reversed: []` instead of `Reversed: [notrebloH]`. Where is the mistake?"
**AI Diagnosis**: When `i` is 0, `src[len - i]` is `src[len]`, the null terminator. It lands in `dest[0]`, so `printf` sees an empty string. The `<=` in the loop is part of the same off-by-one.
**Suggested Fix**: Loop while `i < len` and read `src[len - 1 - i]`.
**Alternative Fixes Tested**: Changing only `<=` to `<` still prints `[]`. A loop counting down from `len - 1` works with `int`, but with `size_t` GCC warns that the condition `i >= 0` is always true.
**Result**: Fixed by correcting both the condition and the index. The final version also takes the buffer size and returns an error when the text does not fit.
