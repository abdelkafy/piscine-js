function letterSpaceNumber(str) {
    const reg = /[a-zA-Z]\s\d(?![a-zA-Z])/g
    return str.match(reg)
}