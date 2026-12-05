function generateParenthesis(n: number): string[] {
    const res: string[] = [];

    function solve(str: string, open: number, close: number): void {
        if (n * 2 <= str.length) {
            res.push(str);
            return;
        }

        if (open < n) {
            solve(str + "(", open + 1, close);
        }
        if (close < open) {
            solve(str + ")", open, close + 1);
        }
    }

    solve("", 0, 0);
    return res;
}
