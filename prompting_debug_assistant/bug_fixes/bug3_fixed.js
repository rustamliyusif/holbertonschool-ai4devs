#!/usr/bin/env node
// Build one shipping label per customer.

function shippingLabel(customer) {
  const city = customer.address?.city?.toUpperCase() ?? 'ADDRESS MISSING';
  return `${customer.name} - ${city}`;
}

const customers = [
  { name: 'Alice', address: { city: 'Baku' } },
  { name: 'Bob' }, // Bob has not filled in an address yet
  { name: 'Carol', address: { city: 'Ganja' } },
];

if (require.main === module) {
  for (const customer of customers) {
    console.log(shippingLabel(customer));
  }
}

module.exports = { shippingLabel };
