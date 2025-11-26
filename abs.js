function isPositive(num) {
    return num > 0
}
function abs(num) {
    const absolue=(num) => (num>=0 ? num : -num)
    return absolue(num)
}
console.log(abs(0))