BEGIN;

INSERT INTO warehouse(code, name) VALUES
    ('MGM', 'Montgomery'), ('BHM', 'Birmingham'), ('MOB', 'Mobile');

INSERT INTO product(sku, name) VALUES
    ('BX-100', 'Shipping box'), ('PL-200', 'Pallet wrap'),
    ('LB-300', 'Label roll'), ('SC-400', 'Barcode scanner');

INSERT INTO stocking_policy(warehouse_code, sku, reorder_point) VALUES
    ('MGM', 'BX-100', 100), ('MGM', 'PL-200', 18), ('MGM', 'LB-300', 25), ('MGM', 'SC-400', 5),
    ('BHM', 'BX-100', 80), ('BHM', 'PL-200', 20), ('BHM', 'LB-300', 20), ('BHM', 'SC-400', 4),
    ('MOB', 'BX-100', 60), ('MOB', 'PL-200', 15), ('MOB', 'LB-300', 12), ('MOB', 'SC-400', 3);

INSERT INTO movement(reference, warehouse_code, sku, quantity) VALUES
    ('R01', 'MGM', 'BX-100', 160), ('R02', 'MGM', 'PL-200', 30),
    ('R03', 'MGM', 'LB-300', 40), ('R04', 'MGM', 'SC-400', 8),
    ('R05', 'BHM', 'BX-100', 180), ('R06', 'BHM', 'PL-200', 24),
    ('R07', 'BHM', 'LB-300', 75), ('R08', 'BHM', 'SC-400', 9),
    ('R09', 'MOB', 'BX-100', 120), ('R10', 'MOB', 'PL-200', 36),
    ('R11', 'MOB', 'LB-300', 55),
    ('S01', 'MGM', 'BX-100', -60), ('S02', 'MGM', 'PL-200', -8),
    ('S03', 'MGM', 'LB-300', -29), ('S04', 'MGM', 'SC-400', -4),
    ('S05', 'BHM', 'BX-100', -28), ('S06', 'BHM', 'PL-200', -4),
    ('S07', 'BHM', 'LB-300', -13), ('S08', 'BHM', 'SC-400', -2),
    ('S09', 'MOB', 'BX-100', -72), ('S10', 'MOB', 'PL-200', -8),
    ('S11', 'MOB', 'LB-300', -16);

COMMIT;
