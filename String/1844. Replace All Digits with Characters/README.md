# [1844. Replace All Digits with Characters](https://leetcode.com/problems/replace-all-digits-with-characters/description/?envType=daily-question&envId=2026-12-13)

**Level:** `Easy`.

**Topics:** `String`.

You are given a **0-indexed** string `s` that has lowercase English letters in its **even** indices and digits in its **odd** indices.

There is a function `shift(c, x)`, where `c` is a character and `x` is a digit, that returns the `x`<sup>th</sup> character after `c`.

-   For example, `shift('a', 5) = 'f'` and `shift('x', 0) = 'x'`.

For every **odd** index `i`, you want to replace the digit `s[i]` with `shift(s[i-1], s[i])`.

Return `s` *after replacing all digits. It is **guaranteed** that* `shift(s[i-1], s[i])` *will never exceed* `'z'`.

**Example 1:**

```txt
Input: s = "a1c1e1"
Output: "abcdef"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('c',1) = 'd'
- s[5] -> shift('e',1) = 'f'
```

**Example 2:**

```txt
Input: s = "a1b2c3d4e"
Output: "abbdcfdhe"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('b',2) = 'd'
- s[5] -> shift('c',3) = 'f'
- s[7] -> shift('d',4) = 'h'
```

**Constraints:**

-   `1 <= s.length <= 100`
-   `s` consists only of lowercase English letters and digits.
-   `s[i]` is a lowercase English letter when `i` is even-indexed and is a digit when `i` is odd-indexed.
-   `s[i-1]` will never exceed `'z'`.

## Approach

Walk the string once, remembering the most recent letter. At every even index the character is already a letter, so record it as `prev` and copy it to the result. At every odd index the character is a digit, so convert it to its numeric value with `r - '0'` and add that offset to the rune value of `prev`; the resulting code point is exactly `shift(prev, digit)`. Since the input alternates letter/digit, the letter the digit refers to is always the character just seen, and the guarantee that the shift never exceeds `'z'` means no wraparound handling is needed.

-   **Time:** `O(n)` iterations, but `O(n^2)` overall in Go because each `res += ...` copies the accumulated string.
-   **Space:** `O(n)` for the result.
