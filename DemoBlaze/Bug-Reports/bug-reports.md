# Bug Reports — DemoBlaze E-Commerce QA

## Defect Summary
- **Application:** `https://www.demoblaze.com`
- **Status Note:** Below is the defect log template with observed mobile/UI edge cases to verify during manual exploratory testing. Update `Status` and `Screenshot` paths after reproducing locally.

---

### Bug ID: `DB-BUG-001`
- **Title:** Product image / card height alignment inconsistency on smaller mobile viewports
- **Module:** Homepage / Product Grid
- **Testing Type:** UI / Responsive
- **Severity:** Low
- **Priority:** Low
- **Environment:** Chromium (Pixel 7 & iPhone 14 emulation)
- **Steps to Reproduce:**
  1. Open `https://www.demoblaze.com` on a mobile viewport (e.g., Pixel 7 or iPhone 14).
  2. Scroll through the product cards in `#tbodyid`.
- **Expected Result:** All product cards and images maintain consistent padding and alignment.
- **Actual Result:** Product descriptions of varying lengths cause uneven card heights across rows.
- **Screenshot:** `DemoBlaze/Screenshots/db-bug-001.png` *(add after capturing)*
- **Status:** Open / To Verify

---

### Bug ID: `DB-BUG-002`
- **Title:** Browser `alert()` popup used for Add to Cart confirmation instead of inline toast
- **Module:** Product Details / Cart
- **Testing Type:** Usability / UI
- **Severity:** Low
- **Priority:** Medium
- **Environment:** Desktop & Mobile Chromium
- **Steps to Reproduce:**
  1. Open any product (e.g., `Samsung galaxy s6`).
  2. Tap **Add to cart**.
- **Expected Result:** Non-blocking inline toast/banner notification confirms the item was added.
- **Actual Result:** Native browser `alert("Product added")` dialog blocks the UI until dismissed.
- **Screenshot:** `DemoBlaze/Screenshots/db-bug-002.png` *(add after capturing)*
- **Status:** Open (UX Observation)

---

### Bug ID: `DB-BUG-003` (Template for New Defects)
- **Title:** `[Short summary of the issue]`
- **Module:** `[Homepage / Cart / Checkout / Login]`
- **Testing Type:** `[Functional / UI / Security / Performance]`
- **Severity:** `[Critical / High / Medium / Low]`
- **Priority:** `[High / Medium / Low]`
- **Environment:** Windows, Chromium (`[Pixel 7 / iPhone 14 / Desktop]`)
- **Steps to Reproduce:**
  1. `[Step 1]`
  2. `[Step 2]`
- **Expected Result:** `[What should happen]`
- **Actual Result:** `[What actually happened]`
- **Screenshot:** `DemoBlaze/Screenshots/[file-name].png`
- **Status:** `[Open / Fixed / Deferred]`