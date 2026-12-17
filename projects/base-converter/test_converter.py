import unittest

from converter import convert


class ConverterTests(unittest.TestCase):
    def test_examples_and_exact_integers(self):
        self.assertEqual(convert('  ff ', 16, 10), '255')
        self.assertEqual(convert('-101101', 2, 16), '-2D')
        self.assertEqual(convert('-000', 8, 16), '0')
        self.assertEqual(convert('9' * 80, 10, 2), format(int('9' * 80), 'b'))
        self.assertEqual(convert('Z' * 128, 36, 10), str(36**128 - 1))

    def test_every_base_round_trips(self):
        for base in range(2, 37):
            with self.subTest(base=base):
                value = '123456789012345678901234567890'
                self.assertEqual(convert(convert(value, 10, base), base, 10), value)

    def test_rejects_invalid_syntax_and_digits(self):
        for value in ('', '+', '--1', '10.1', '1 0', '١', 'ß', '0' * 129, '2'):
            with self.subTest(value=value), self.assertRaises(ValueError):
                convert(value, 2, 10)
        for base in (1, 37, 2.0, True):
            with self.subTest(base=base), self.assertRaises(ValueError):
                convert('1', base, 10)


if __name__ == '__main__':
    unittest.main()
