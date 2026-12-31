-- SQL Validation Queries — E-Commerce QA Portfolio (DemoBlaze & SauceDemo Alignment)
-- Note: Reference schema queries for backend database verification alongside UI/API tests.

-- 1. Verify active products and pricing integrity
SELECT id, title, category, price
FROM products
WHERE is_active = 1
  AND price > 0
ORDER BY id;

-- 2. Detect duplicate product SKUs or titles
SELECT title, COUNT(*) AS duplicate_count
FROM products
GROUP BY title
HAVING COUNT(*) > 1;

-- 3. Filter products by category (aligns with DemoBlaze /bycat -> notebook)
SELECT id, title, price
FROM products
WHERE LOWER(category) = 'notebook';

-- 4. Validate cart item totals against catalog prices
SELECT
    c.session_cookie,
    COUNT(ci.id) AS item_count,
    SUM(p.price) AS calculated_total
FROM carts c
JOIN cart_items ci ON ci.cart_id = c.id
JOIN products p ON p.id = ci.product_id
GROUP BY c.session_cookie;

-- 5. Check for orphaned cart items (referential integrity)
SELECT ci.id, ci.cart_id, ci.product_id
FROM cart_items ci
LEFT JOIN products p ON p.id = ci.product_id
WHERE p.id IS NULL;

-- 6. Audit completed orders and verify non-negative totals
SELECT order_id, customer_name, total_amount, status, created_at
FROM orders
WHERE total_amount <= 0
   OR status NOT IN ('CONFIRMED', 'PENDING', 'CANCELLED');

-- 7. Security check: identify failed login bursts for brute-force review
SELECT username, COUNT(*) AS failed_attempts, MAX(attempt_time) AS last_attempt
FROM auth_audit_log
WHERE success = 0
GROUP BY username
HAVING COUNT(*) >= 5
ORDER BY failed_attempts DESC;