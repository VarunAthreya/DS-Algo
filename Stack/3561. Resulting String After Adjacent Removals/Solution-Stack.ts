function resultingString(s: string): string {
    const st = [];

    for (let ch of s) {
        if (st.length < 1) {
            st.push(ch);
            continue;
        }

        const a = ch;
        const b = st[st.length - 1];
        if (isConsecutive(a, b)) {
            st.pop();
        } else {
            st.push(ch);
        }
    }

    return st.join("");
}

function isConsecutive(a: string, b: string): boolean {
    const value = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
    // console.log(`${a} - ${b} = ${value}`);
    return value === 1 || value === 25 ? true : false;
