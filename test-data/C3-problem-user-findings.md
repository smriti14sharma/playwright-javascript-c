# Module C3 - Problem User Exploratory Testing Findings

## Application
- Application: Sauce Demo
- User: `problem_user`
- Browser: Chromium
- Test file: `tests/ui/problem-user-exploration.spec.js`

## Defect 1: Incorrect Product Images

**Summary:** All products display the same generic image instead of their respective product images.

**Steps to Reproduce:**
1. Open Sauce Demo.
2. Log in using `problem_user`.
3. Navigate to the Products page.
4. Inspect the images displayed for all six products.
5. Compare the image sources with those displayed for `standard_user`.

**Expected Result:** Each product should display its correct, corresponding image.

**Actual Result:** All six products use the same image source: `/assets/sl-404-Cq1a9k9X.jpg`. The standard user displays six different product-specific image sources.

**Evidence:** Captured through Playwright using `getProductImageDetails()`.

**Status:** Confirmed defect.

---

## Defect 2: Price Sorting Does Not Work

**Summary:** Selecting Price (low to high) does not sort products by ascending price.

**Steps to Reproduce:**
1. Open Sauce Demo.
2. Log in using `problem_user`.
3. Navigate to the Products page.
4. Select Price (low to high) from the sorting dropdown.
5. Observe the product order and prices.

**Expected Result:** Products should be displayed in ascending price order.

Expected price sequence:
- $7.99
- $9.99
- $15.99
- $15.99
- $29.99
- $49.99

**Actual Result:** Products remain in their original order with prices:
- $29.99
- $9.99
- $15.99
- $49.99
- $7.99
- $15.99

**Evidence:** Captured through Playwright using `getProductNames()` and `getProductPrices()`.

**Status:** Confirmed defect.

---

## Additional Observations

| Functionality | Observation | Result |
|---|---|---|
| Login | Problem user successfully logged in | Working |
| Product listing | Six products displayed | Working |
| Add to Cart | Cart badge updated to 1 | Working |
| Remove from Cart | Cart contained zero items after removal | Working |
| Cart badge | Badge locator still matched one element after removal; displayed text was not verified | Needs text verification |

## Conclusion

Two confirmed defects were identified during C3 exploratory testing:

1. Incorrect product images.
2. Price sorting does not work.

Other tested functionality, including login, product listing, adding products to cart, and removing products from cart, behaved as expected based on the observations recorded above.