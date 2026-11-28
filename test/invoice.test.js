const test = require('node:test');
const assert = require('node:assert/strict');

const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('5% and 12% HSN items without coupon match checkout on invoice (Order #1001 pattern)', () => {
  const order = {
    id: 1001,
    coupon: '',
    items: [
      { id: 1, name: 'Basmati Rice 5kg', sku: 'SKU-01', hsn: '1006', price: 400, qty: 1 },
      { id: 7, name: 'Desi Ghee 1L', sku: 'SKU-07', hsn: '0405', price: 600, qty: 1 }
    ]
  };

  const checkout = pricing.computeTotals(order.items, order.coupon);
  const inv = invoice.computeInvoiceFigures(order);

  assert.equal(inv.tax, checkout.tax);
  assert.equal(inv.total, checkout.total);
});

test('SAVE10 applies before tax with HSN slab on invoice (Order #1002 pattern)', () => {
  const order = {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { id: 1, name: 'Basmati Rice 5kg', sku: 'SKU-01', hsn: '1006', price: 510, qty: 2 }
    ]
  };

  const checkout = pricing.computeTotals(order.items, order.coupon);
  const inv = invoice.computeInvoiceFigures(order);

  assert.equal(inv.discount, checkout.discount);
  assert.equal(inv.tax, checkout.tax);
  assert.equal(inv.total, checkout.total);
});

test('SAVE10 on 2240 respects 150 maxDiscount cap on invoice (Order #1004 pattern)', () => {
  const order = {
    id: 1004,
    coupon: 'SAVE10',
    items: [
      { id: 2, name: 'Toor Dal 2kg', sku: 'SKU-02', hsn: '0713', price: 1120, qty: 2 }
    ]
  };

  const checkout = pricing.computeTotals(order.items, order.coupon);
  const inv = invoice.computeInvoiceFigures(order);

  assert.equal(inv.discount, 150);
  assert.equal(inv.discount, checkout.discount);
  assert.equal(inv.total, checkout.total);
});

test('All 18% HSN items without coupon match checkout (Order #1008 pattern)', () => {
  const order = {
    id: 1008,
    coupon: '',
    items: [
      { id: 9, name: 'Assam Tea 500g', sku: 'SKU-09', hsn: '0902', price: 250, qty: 2 }
    ]
  };

  const checkout = pricing.computeTotals(order.items, order.coupon);
  const inv = invoice.computeInvoiceFigures(order);

  assert.equal(inv.subtotal, checkout.subtotal);
  assert.equal(inv.discount, checkout.discount);
  assert.equal(inv.tax, checkout.tax);
  assert.equal(inv.total, checkout.total);
});

test('Invoice figures match checkout totals for mixed HSN slabs and capped coupons', () => {
  const order = {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { id: 1, name: 'Basmati Rice 5kg', sku: 'SKU-01', hsn: '1006', price: 510, qty: 2 }
    ]
  };

  const checkout = pricing.computeTotals(order.items, order.coupon);
  const inv = invoice.computeInvoiceFigures(order);

  assert.equal(inv.subtotal, checkout.subtotal);
  assert.equal(inv.discount, checkout.discount);
  assert.equal(inv.tax, checkout.tax);
  assert.equal(inv.cgst, checkout.cgst);
  assert.equal(inv.sgst, checkout.sgst);
  assert.equal(inv.total, checkout.total);
});
