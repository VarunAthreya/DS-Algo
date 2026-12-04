func firstMatchingIndex(s string) int {
	n := len(s)
	for i := 0; i < n; i++ {
		a := string(s[i])
		ind := int(math.Abs(float64(n - i - 1)))
		b := string(s[ind])
		if a == b {
			return i
		}
	}
	return -1
}
