function letterSpaceNumber(str) {
    const reg = /\w\s[0-9](?!\w)/g
    return str.match(reg)? str.match(reg):[]
}
