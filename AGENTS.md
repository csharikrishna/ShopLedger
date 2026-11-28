# AGENTS.md — ShopLedger

## Stack
- Runtime: Node.js (`v22+`)
- Framework: Express (`^4.17.1`), `body-parser` (`^1.19.0`)
- Storage: Local JSON (`data/db.json`)

## Module Map
- `server.js` — Express entry point, static UI, `/api` mounts, `GET /orders/:id/invoice`
- `config.js` — Shop metadata, HSN GST slabs (`5%`, `12%`, `18%`), coupon rules
- `routes/products.js` — Product catalog endpoints
- `routes/orders.js` — Order list, lookup, creation (`POST /api/orders`), cancellation
- `routes/customers.js` — Khata customer accounts and settlements
- `routes/reports.js` — Sales, GST, and admin export/reset endpoints
- `lib/store.js` — Synchronous JSON read/write for `data/db.json`
- `lib/inventory.js` — Stock lookup, check, reserve, release
- `lib/tax.js` — HSN GST rate resolution and CGST/SGST split
- `lib/coupons.js` — Coupon normalization, validation, and capped discount calculation
- `lib/pricing.js` — Checkout totals with pre-tax proportional discount & HSN GST
- `lib/orders.js` — Order CRUD, filtering, and cancellation
- `lib/ledger.js` — Khata credit debiting, reversal, and settlement
- `lib/invoice.js` — Printable HTML tax invoice (`computeInvoiceFigures`, `render`)
- `lib/dates.js` — Date formatting and normalization
- `lib/reports.js` — Sales and GST report aggregations

## Commands
- Start app: `npm start` (`node server.js`)
- Run tests: `node --test`

## Mandatory Engineering Rules
1. Write characterization tests before changing behaviour.
2. Change only the module(s) relevant to the selected ticket.
3. Tests must never read or write `data/db.json`.
4. Add no dependencies.
5. Make the smallest fix that works.

## Ticket Scope (Ticket 1 — Issue #1)
- Permitted production files: `lib/invoice.js` (`lib/tax.js` only if genuinely necessary)
- Test file: `test/invoice.test.js`
