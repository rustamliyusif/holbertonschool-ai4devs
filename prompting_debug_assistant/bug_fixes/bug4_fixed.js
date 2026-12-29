#!/usr/bin/env node
// Summarize prices typed into a web form (form values arrive as strings).

function toPrice(value) {
  const price = Number(value);
  // Number('') is 0, so blank fields need their own check.
  if (String(value).trim() === '' || !Number.isFinite(price)) {
    throw new TypeError(`Invalid price: "${value}"`);
  }
  return price;
}

function summarize(prices) {
  const sorted = prices.map(toPrice).sort((a, b) => a - b);
  const total = sorted.reduce((sum, price) => sum + price, 0);
  return {
    cheapest: sorted[0],
    mostExpensive: sorted[sorted.length - 1],
    total: Number(total.toFixed(2)),
  };
}

if (require.main === module) {
  const formValues = ['25', '100', '9.99'];
  console.log(summarize(formValues));
}

module.exports = { summarize };
