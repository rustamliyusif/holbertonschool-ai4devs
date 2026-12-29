# Fix Validation

Outputs below were observed with Python 3.13.7, Node.js 26.15.0 and GCC 6.3.0 (`-Wall -Wextra`, no warnings).

## Bug 1 – bug1_fixed.py
Test 1: normal cart
- **Input**: `[("bread", 1.20, 2), ("milk", 0.95, 3), ("coffee", 6.50, 1)]`
- **Expected Output**: `Total: 11.75`
- **Actual Output**: `Total: 11.75`
- **Status**: ✅ Passed

Test 2 (edge case): empty cart
- **Input**: `receipt_total([])`
- **Expected Output**: `0`
- **Actual Output**: `0`
- **Status**: ✅ Passed

Test 3 (edge case): floating-point rounding
- **Input**: `receipt_total([("pen", 0.1, 3)])`
- **Expected Output**: `0.3`
- **Actual Output**: `0.3`
- **Status**: ✅ Passed

## Bug 2 – bug2_fixed.py
Test 1: odd number of unsorted values
- **Input**: `[120, 340, 95, 210, 180]`
- **Expected Output**: `Median: 180 ms`
- **Actual Output**: `Median: 180 ms`
- **Status**: ✅ Passed

Test 2: even number of values
- **Input**: `median([4, 1, 3, 2])`
- **Expected Output**: `2.5`
- **Actual Output**: `2.5`
- **Status**: ✅ Passed

Test 3 (edge case): empty list
- **Input**: `median([])`
- **Expected Output**: `ValueError` with a clear message
- **Actual Output**: `ValueError: median of an empty list is undefined`
- **Status**: ✅ Passed

## Bug 3 – bug3_fixed.js
Test 1: the three customers in the script
- **Input**: Alice (Baku), Bob (no address), Carol (Ganja)
- **Expected Output**: `Alice - BAKU`, `Bob - ADDRESS MISSING`, `Carol - GANJA`
- **Actual Output**: `Alice - BAKU`, `Bob - ADDRESS MISSING`, `Carol - GANJA`
- **Status**: ✅ Passed

Test 2 (edge case): address without a city
- **Input**: `shippingLabel({ name: 'Dan', address: {} })`
- **Expected Output**: `Dan - ADDRESS MISSING`
- **Actual Output**: `Dan - ADDRESS MISSING`
- **Status**: ✅ Passed

Test 3 (edge case): address is null
- **Input**: `shippingLabel({ name: 'Eve', address: null })`
- **Expected Output**: `Eve - ADDRESS MISSING`
- **Actual Output**: `Eve - ADDRESS MISSING`
- **Status**: ✅ Passed

## Bug 4 – bug4_fixed.js
Test 1: normal form values
- **Input**: `['25', '100', '9.99']`
- **Expected Output**: `{ cheapest: 9.99, mostExpensive: 100, total: 134.99 }`
- **Actual Output**: `{ cheapest: 9.99, mostExpensive: 100, total: 134.99 }`
- **Status**: ✅ Passed

Test 2 (edge case): blank field
- **Input**: `['25', '']`
- **Expected Output**: `TypeError` naming the invalid value
- **Actual Output**: `TypeError: Invalid price: ""`
- **Status**: ✅ Passed

Test 3 (edge case): floating-point total
- **Input**: `['0.1', '0.2']`
- **Expected Output**: `{ cheapest: 0.1, mostExpensive: 0.2, total: 0.3 }`
- **Actual Output**: `{ cheapest: 0.1, mostExpensive: 0.2, total: 0.3 }`
- **Status**: ✅ Passed

## Bug 5 – bug5_fixed.c
Test 1: normal word
- **Input**: `Holberton`
- **Expected Output**: `Reversed: [notrebloH]`
- **Actual Output**: `Reversed: [notrebloH]`
- **Status**: ✅ Passed

Test 2 (edge case): empty string
- **Input**: `""`
- **Expected Output**: `Reversed: []`
- **Actual Output**: `Reversed: []`
- **Status**: ✅ Passed

Test 3 (edge case): text one character too long for the 32-byte buffer
- **Input**: 32 × `x`
- **Expected Output**: `Error: text is too long`, exit code 1
- **Actual Output**: `Error: text is too long`, exit code 1
- **Status**: ✅ Passed
