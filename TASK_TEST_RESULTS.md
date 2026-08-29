# Manual Test Checklist — Circuitry Frontend

Run through this after `npm install && npm run dev`. Mark each row once you've
verified it in the browser (Chrome DevTools device toolbar for the
768px/390px checks).

| # | Test | Result |
|---|---|---|
| 1 | All routes open from Navbar and internal links | ☐ |
| 2 | Refresh on a product detail page keeps working | ☐ |
| 3 | Search for an existing and a non-existing product | ☐ |
| 4 | Apply more than one filter, then clear all filters | ☐ |
| 5 | Add a product to the cart, then refresh the page | ☐ |
| 6 | Try adding more quantity than available stock | ☐ |
| 7 | Edit quantity and remove a product from the cart | ☐ |
| 8 | Complete Checkout with valid data, and with missing data | ☐ |
| 9 | Log in as `customer@demo.test` and try opening `/admin` | ☐ |
| 10 | Log in as `admin@demo.test` and open the admin dashboard | ☐ |
| 11 | Check the UI at 1440px, 768px and 390px widths | ☐ |
| 12 | Tab through the UI with the keyboard and check focus rings | ☐ |
| 13 | Run `npm run build` and confirm it succeeds | ☐ |

## Notes

- This checklist ships unfilled because the sandbox used to generate this
  project has no internet access and could not run `npm install`/`npm run
  dev`/`npm run build`. Please execute each row locally and record the
  result (✅ / ❌ + note) before submitting.
