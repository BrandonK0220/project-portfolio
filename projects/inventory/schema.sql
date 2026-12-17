PRAGMA foreign_keys = ON;

CREATE TABLE product (
    sku TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL
);

CREATE TABLE warehouse (
    code TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL
);

CREATE TABLE stocking_policy (
    warehouse_code TEXT NOT NULL REFERENCES warehouse(code),
    sku TEXT NOT NULL REFERENCES product(sku),
    reorder_point INTEGER NOT NULL CHECK (typeof(reorder_point) = 'integer' AND reorder_point >= 0),
    PRIMARY KEY (warehouse_code, sku)
);

CREATE TABLE movement (
    reference TEXT PRIMARY KEY NOT NULL,
    warehouse_code TEXT NOT NULL,
    sku TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (typeof(quantity) = 'integer' AND quantity <> 0),
    FOREIGN KEY (warehouse_code, sku) REFERENCES stocking_policy(warehouse_code, sku)
);

CREATE INDEX movement_stock_position ON movement(warehouse_code, sku);

CREATE TRIGGER movement_reference_once
BEFORE INSERT ON movement
WHEN EXISTS (SELECT 1 FROM movement WHERE reference = NEW.reference)
BEGIN
    SELECT RAISE(ABORT, 'Movement reference already posted');
END;

CREATE TRIGGER movement_cannot_overdraw
BEFORE INSERT ON movement
WHEN NEW.quantity < 0 AND NEW.quantity + COALESCE((
    SELECT SUM(quantity) FROM movement
    WHERE warehouse_code = NEW.warehouse_code AND sku = NEW.sku
), 0) < 0
BEGIN
    SELECT RAISE(ABORT, 'Insufficient stock');
END;

CREATE TRIGGER movement_cannot_update
BEFORE UPDATE ON movement
BEGIN
    SELECT RAISE(ABORT, 'Posted movement cannot be edited');
END;

CREATE TRIGGER movement_cannot_delete
BEFORE DELETE ON movement
BEGIN
    SELECT RAISE(ABORT, 'Posted movement cannot be deleted');
END;
