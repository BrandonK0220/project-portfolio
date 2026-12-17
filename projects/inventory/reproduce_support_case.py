"""Reproduce a duplicate-receipt support case in a disposable SQLite database.

Uses fictional seed data only. No network, external system, or database file is
accessed. The attempted duplicate insert is expected to fail; all seeded rows
must remain unchanged. Run from any directory with Python 3.10 or newer.
"""

from contextlib import closing
import sqlite3

from inventory import load_inventory, stock_report


RECEIPT = ('R01', 'MGM', 'BX-100', 160)


def snapshot(connection):
    return [tuple(row) for row in connection.execute(
        'SELECT reference, warehouse_code, sku, quantity '
        'FROM movement ORDER BY reference'
    )]


def verify(condition, message):
    if not condition:
        raise AssertionError(message)


def main():
    with closing(load_inventory()) as connection:
        before = snapshot(connection)
        receipt = connection.execute(
            'SELECT reference, warehouse_code, sku, quantity '
            'FROM movement WHERE reference = ?', (RECEIPT[0],)
        ).fetchone()
        verify(receipt is not None and tuple(receipt) == RECEIPT,
               'The seed must contain the exact receipt being retried.')
        print('Case AS-001 | fictional support lab | SQLite :memory:')
        print('Existing receipt: R01 | MGM | BX-100 | +160')

        try:
            connection.execute(
                'INSERT INTO movement '
                '(reference, warehouse_code, sku, quantity) VALUES (?, ?, ?, ?)',
                RECEIPT,
            )
        except sqlite3.IntegrityError as error:
            verify(str(error) == 'Movement reference already posted',
                   f'Unexpected database error: {error}')
            print(f'Retry rejected: {error}')
        else:
            raise AssertionError('The duplicate receipt should have been rejected.')
        finally:
            connection.rollback()

        ledger = [tuple(row) for row in connection.execute(
            'SELECT reference, quantity FROM movement '
            'WHERE warehouse_code = ? AND sku = ? ORDER BY reference',
            ('MGM', 'BX-100'),
        )]
        verify(ledger == [('R01', 160), ('S01', -60)],
               'The stock investigation must include both receipt and shipment.')
        print('Ledger: R01 +160; S01 -60; on hand = 100')

        after = snapshot(connection)
        verify(before == after, 'Retry must not change any seeded movement.')
        count, total = connection.execute(
            'SELECT COUNT(*), SUM(quantity) FROM movement '
            'WHERE warehouse_code = ? AND sku = ?', ('MGM', 'BX-100')
        ).fetchone()
        verify((count, total) == (2, 100), 'No double-counting is permitted.')
        row = next(row for row in stock_report(connection)
                   if row['warehouse'] == 'Montgomery' and row['sku'] == 'BX-100')
        verify((row['on_hand'], row['reorder_point'], row['reorder']) == (100, 100, 1),
               'The balance at the reorder threshold must still show Reorder.')
        print('Verified: 2 movements; 100 on hand; reorder threshold 100; Reorder')
        print(f'PASS: all {len(after)} seeded movements unchanged; no database files written.')


if __name__ == '__main__':
    main()
