#!/usr/bin/env python3
"""指定した文字列の出現回数を比較します。数字の途中は除き、文意は判定しません。"""
import argparse
import re
import sys
from pathlib import Path


def protected_pattern(value):
    """Keep the literal intact, including punctuation, units and digit width."""
    literal = re.escape(value)
    # Python's Unicode \d also matches full-width decimal digits.
    if value[0].isdecimal():
        literal = r"(?<!\d)(?<!\d[.,．，])" + literal
    if value[-1].isdecimal():
        literal += r"(?!\d|[.,．，]\d)"
    elif re.search(r"\d[時分]$", value):
        # A more precise time such as 17時30分 needs review, too.
        literal += r"(?!\d)"
    return re.compile(literal)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    parser.add_argument("--protect", action="append", required=True,
                        help="保護する文字列。数値は単位や小数部も含めて指定します。複数指定可。")
    args = parser.parse_args()
    if any(not value.strip() for value in args.protect):
        parser.error("--protect must not be empty or whitespace only")
    try:
        before, after = (path.read_text(encoding="utf-8") for path in (args.before, args.after))
    except (OSError, UnicodeError) as error:
        print(f"検査できません: {error}", file=sys.stderr)
        return 2
    failed = False
    for index, value in enumerate(dict.fromkeys(args.protect), 1):
        pattern = protected_pattern(value)
        a = sum(1 for _ in pattern.finditer(before))
        b = sum(1 for _ in pattern.finditer(after))
        if a == 0 or a != b:
            failed = True
            print(f"要確認: 指定{index}（原文 {a}件 → 修正文 {b}件）", file=sys.stderr)
    if failed:
        return 1
    print(f"指定した文字列の出現回数が一致: {len(set(args.protect))}項目")
    return 0


if __name__ == "__main__":
    sys.exit(main())
