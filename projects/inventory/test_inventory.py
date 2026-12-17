import sqlite3
import unittest

from inventory import load_inventory, stock_report


class InventoryTests(unittest.TestCase):
    def setUp(self):
        self.connection = load_inventory()
        self.addCleanup(self.connection.close)

    def test_zero_and_threshold_stock_trigger_reorder(self):
        rows = stock_report(self.connection)
        self.assertEqual(len(rows), 12)
        scanner = next(row for row in rows if row['warehouse'] == 'Mobile' and row['sku'] == 'SC-400')
        self.assertEqual((scanner['on_hand'], scanner['reorder']), (0, 1))
        box = next(row for row in rows if row['warehouse'] == 'Montgomery' and row['sku'] == 'BX-100')
        self.assertEqual((box['on_hand'], box['reorder']), (100, 1))

    def test_ledger_rejects_invalid_changes(self):
        statements = [
            ("INSERT INTO movement VALUES ('bad', 'MGM', 'BX-100', -101)", 'Insufficient stock'),
            ("INSERT OR REPLACE INTO movement VALUES ('R01', 'MGM', 'BX-100', 1)", 'already posted'),
            ("INSERT INTO movement VALUES ('bad', 'MGM', 'missing', 10)", 'FOREIGN KEY'),
            ("UPDATE movement SET quantity = 200 WHERE reference = 'R01'", 'cannot be edited'),
            ("DELETE FROM movement WHERE reference = 'R01'", 'cannot be deleted'),
        ]
        for sql, reason in statements:
            with self.subTest(statement=sql), self.assertRaisesRegex(sqlite3.IntegrityError, reason):
                self.connection.execute(sql)


if __name__ == '__main__':
    unittest.main()
