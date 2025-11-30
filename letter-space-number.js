function letterSpaceNumber(str) {
    const reg = /\w\s[0-9](?!\w)/g
    return str.match(reg)
}
console.log(letterSpaceNumber('He is 8 or 9 years old, not 10.'));
