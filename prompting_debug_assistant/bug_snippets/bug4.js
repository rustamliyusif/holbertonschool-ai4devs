#!/usr/bin/env node
// Summarize prices typed into a web form (form values arrive as strings).

function summarize(prices) {
  const sorted = [...prices].sort();
  const total = prices.reduce((sum, price) => sum + price, 0);
  return {
    cheapest: sorted[0],
    mostExpensive: sorted[sorted.length - 1],
    total,
  };
}

const formValues = ['25', '100', '9.99'];
console.log(summarize(formValues));
