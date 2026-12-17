"""Convert a signed integer between bases 2–36 without loss of precision."""

import argparse
import re

DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'


def convert(number: str, source_base: int, target_base: int) -> str:
    if any(type(base) is not int or not 2 <= base <= 36 for base in (source_base, target_base)):
        raise ValueError('Both bases must be integers from 2 to 36.')
    number = number.strip()
    if not re.fullmatch(r'[+-]?[0-9A-Za-z]{1,128}', number):
        raise ValueError('Enter 1–128 digits with an optional leading sign.')
    negative = number.startswith('-')
    magnitude = 0
    for char in number.lstrip('+-').upper():
        digit = DIGITS.index(char)
        if digit >= source_base:
            raise ValueError(f'{char} is not a valid digit in base {source_base}.')
        magnitude = magnitude * source_base + digit

    result = []
    while magnitude:
        magnitude, remainder = divmod(magnitude, target_base)
        result.append(DIGITS[remainder])
    if not result:
        return '0'
    return ('-' if negative else '') + ''.join(reversed(result))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('number')
    parser.add_argument('source_base', type=int)
    parser.add_argument('target_base', type=int)
    args = parser.parse_args()
    try:
        print(convert(args.number, args.source_base, args.target_base))
    except ValueError as error:
        parser.error(str(error))


if __name__ == '__main__':
    main()
