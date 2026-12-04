# [3884. First Matching Character From Both Ends](https://leetcode.com/problems/first-matching-character-from-both-ends/description/?envType=daily-question&envId=2026-12-04)

**Level:** `Easy`.

**Topics:** `Two Pointers`, `String`.

You are given a string `s` of length `n` consisting of lowercase English letters.

Return the smallest index `i` such that `s[i] == s[n - i - 1]`.

If no such index exists, return `-1`.

**Example 1:**

```txt
Input: s = "abcacbd"
Output: 1
Explanation: At index i = 1, s[1] and s[5] are both 'b'. No smaller index satisfies the condition, so the answer is 1.
```

**Example 2:**

```txt
Input: s = "abc"
Output: 1
Explanation: At index i = 1, the two compared positions coincide, so both characters are 'b'. No smaller index satisfies the condition, so the answer is 1.
```

**Example 3:**

```txt
Input: s = "abcdab"
Output: -1
Explanation: For every index i, the characters at positions i and n - i - 1 are different. Therefore, no valid index exists.
```

**Constraints:**

-   `1 <= n == s.length <= 100`
-   `s` consists of lowercase English letters.

## Approach

Scan the indices from left to right and compare each character with the character at its mirrored index, `n - i - 1`. Returning immediately on the first match gives the smallest valid index. For odd-length strings, the center character matches itself, as required. If the scan finishes without a match, return `-1`.

-   **Time:** `O(n)`.
-   **Space:** `O(1)`.
