let res: string[] = [];
function generateParenthesis(n: number): string[] {
    res = [];
    solve("", n);

    return res;
}

function solve(str: string, n: number): void {
    if (n * 2 <= str.length) {
        if (isValid(str)) res.push(str);
        // else return "";
        return;
    }
    solve(str + "(", n);
    solve(str + ")", n);
    // return "";
}

function isValid(str: string): boolean {
    const st: string[] = [];

    for (const ch of str) {
        st.push(ch);

        if (st.length >= 2) {
            if (st.at(-2) === "(" && st.at(-1) == ")") {
                st.pop();
                st.pop();
            }
        }
    }

    return st.length === 0;
}
