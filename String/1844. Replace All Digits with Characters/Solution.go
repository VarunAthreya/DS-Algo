func replaceDigits(s string) string {
	res := ""
	var prev rune
	for i, r := range s {

		if i%2 == 0 {
			prev = r
			res += string(rune(r))
		} else {
			res += string(rune(int(r-'0') + int(prev)))
		}
	}

	return res
}
