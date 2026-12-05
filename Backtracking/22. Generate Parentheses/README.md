# [22. Generate Parentheses](https://leetcode.com/problems/generate-parentheses/description/?envType=problem-list-v2&envId=backtracking)

**Level:** `Medium`.

**Topics:** `String`, `Dynamic Programming`, `Backtracking`, `Bracket Sequences`.

Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

**Example 1:**

```txt
Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
```

**Example 2:**

```txt
Input: n = 1
Output: ["()"]
```

**Constraints:**

-   `1 <= n <= 8`

## Approach 1 — Generate every sequence, then validate

Recursively append either `'('` or `')'` until the string has length `2n`, generating every possible parenthesis sequence of that length. At each leaf, validate the sequence by pushing characters onto a stack and removing each adjacent `()` pair. If the stack is empty after the scan, every opening parenthesis was matched, so add the sequence to the result.

-   **Time:** `O(n * 4^n)` — there are `2^(2n) = 4^n` candidate sequences, and each validation scans `O(n)` characters.
-   **Space:** `O(n)` auxiliary space for the recursion and validation stack, excluding the returned combinations.

## Approach 2 — Backtracking with open and close counts

Build only prefixes that can still become valid combinations. Track how many opening and closing parentheses have been used:

-   Append `'('` only while fewer than `n` opening parentheses have been used.
-   Append `')'` only when fewer closing than opening parentheses have been used, ensuring no prefix has an unmatched closing parenthesis.

When the string reaches length `2n`, both counts equal `n` and the combination is valid, so add it to the result. This avoids generating and separately validating invalid candidates.

Let `C_n = (1 / (n + 1)) * binomial(2n, n)` be the `n`th Catalan number, which counts the valid combinations.

-   **Time:** `O(n * C_n)`, including the cost of constructing the strings.
-   **Space:** `O(n)` auxiliary space for recursion, excluding the returned combinations.

| Approach | Time | Auxiliary space |
| --- | --- | --- |
| Generate and validate | `O(n * 4^n)` | `O(n)` |
| Pruned backtracking | `O(n * C_n)` | `O(n)` |
