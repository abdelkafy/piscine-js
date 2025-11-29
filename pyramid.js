function pyramid(str, bar) {
    let res = ""
    let deep = bar
    while (deep > 0) {
        let co = 0
        let flag = false
        for (let i = 0; i < (bar * 2 - deep) * str.length; i++) {
            if (co == bar - deep + (bar-deep+1)) {
                break
            }
            if (i + 1 == deep*str.length -1) {
                flag = true
            }
            if (flag) {
                res += str
                co++
            } else {
                res += " "
            }
        }
        if (deep == 1) {
            return res
        }
        res += "\n"
        deep--
    }
}

