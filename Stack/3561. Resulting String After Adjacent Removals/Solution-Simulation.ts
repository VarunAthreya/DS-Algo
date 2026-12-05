function resultingString(s: string): string {
    for (let i = 1; i < s.length; i++) {
        if (isConsecutive(s[i], s[i - 1])) {
            s = s.slice(0, i - 1) + s.slice(i + 1);
            i = Math.max(i - 2, 0);
        }
    }

    return s;
}

function isConsecutive(a: string, b: string): boolean {
    const value = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
    console.log(`${a} - ${b} = ${value}`);
    return value === 1 || value === 25 ? true : false;
}
