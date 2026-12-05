# [3561. Resulting String After Adjacent Removals](https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/?envType=daily-question&envId=2026-12-05)

**Level:** `Medium`.

**Topics:** `String`, `Stack`, `Simulation`.

You are given a string `s` consisting of lowercase English letters.

You must repeatedly perform the following operation while the string `s` has at least two consecutive characters:

-   Remove the leftmost pair of adjacent characters in the string that are consecutive in the alphabet, in either order (e.g., `'a'` and `'b'`, or `'b'` and `'a'`).
-   Shift the remaining characters to the left to fill the gap.

Return the resulting string after no more operations can be performed.

**Note:** Consider the alphabet as circular, thus `'a'` and `'z'` are consecutive.

**Example 1:**

```txt
Input: s = "abc"
Output: "c"
Explanation: Remove "ab" from the string, leaving "c" as the remaining string. No further operations are possible.
```

**Example 2:**

```txt
Input: s = "adcb"
Output: ""
Explanation: Remove "dc" from the string, leaving "ab". Then remove "ab", leaving "". No further operations are possible.
```

**Example 3:**

```txt
Input: s = "zadb"
Output: "db"
Explanation: Remove "za" from the string, leaving "db". No further operations are possible.
```

**Constraints:**

-   `1 <= s.length <= 10^5`
-   `s` consists only of lowercase English letters.

## Approach 1 — Stack

Scan the string from left to right while maintaining the surviving characters on a stack. If the current character and the character at the top of the stack are consecutive in the circular alphabet, remove the top character; otherwise, push the current character. A character-code difference of `1` identifies ordinary consecutive letters, while `25` handles `'a'` and `'z'`.

The stack represents the result of applying all removals to the prefix processed so far. Popping can expose a new removable pair, which is handled when the next character is examined. Joining the stack produces the final string.

-   **Time:** `O(n)`.
-   **Space:** `O(n)`.

## Approach 2 — Direct string simulation

Scan adjacent pairs in the string. When a consecutive pair is found, remove it using slicing and move the scan position back to account for the newly adjacent characters around the removed pair. Continue until no more pairs can be removed.

-   **Time:** `O(n^2)` in the worst case due to repeated string slicing and copying.
-   **Space:** `O(n)` for the intermediate strings.

| Approach | Time | Space |
| --- | --- | --- |
| Stack | `O(n)` | `O(n)` |
| Direct string simulation | `O(n^2)` worst case | `O(n)` |
