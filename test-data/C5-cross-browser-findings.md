# Module C5 - Cross-Browser Testing Findings

## Application
- Application: Sauce Demo
- Browsers: Chromium and Firefox
- Test Framework: Playwright
- Execution: Full regression suite

## Execution Summary

| Browser | Tests Executed | Passed | Failed |
|---|---:|---:|---:|
| Chromium | 5 | 5 | 0 |
| Firefox | 5 | 5 | 0 |

## Functional Comparison

| Functionality | Chromium | Firefox |
|---|---|---|
| Standard user checkout | Passed | Passed |
| Locked-out user login | Passed | Passed |
| Problem user exploration | Passed | Passed |
| Performance glitch login | Passed | Passed |
| Standard user image comparison | Passed | Passed |

## Observed Differences

### 1. Remove from Cart

- Chromium: Cart contained zero items after removal.
- Firefox: Cart contained one item after removal.
- Status: Requires further investigation.

### 2. Product Image Loading

- Product image source URLs were consistent across browsers for standard_user.
- Image loading indicators varied during capture.
- Status: No confirmed browser-specific defect.

## Conclusion

All 10 test executions passed across Chromium and Firefox.

The observed cart behavior difference requires further investigation.
No additional browser-specific defect is confirmed at this stage.