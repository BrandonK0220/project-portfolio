WITH balances AS (
    SELECT warehouse_code, sku, SUM(quantity) AS on_hand
    FROM movement
    GROUP BY warehouse_code, sku
)
SELECT w.name AS warehouse, p.name AS product, p.sku,
       COALESCE(b.on_hand, 0) AS on_hand, s.reorder_point,
       COALESCE(b.on_hand, 0) <= s.reorder_point AS reorder
FROM stocking_policy AS s
JOIN warehouse AS w ON w.code = s.warehouse_code
JOIN product AS p ON p.sku = s.sku
LEFT JOIN balances AS b ON b.warehouse_code = s.warehouse_code AND b.sku = s.sku
ORDER BY w.name, reorder DESC, p.name;
