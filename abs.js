function isPositive(num) {
    return num > 0
}
function abs(num) {
    if (num > 0) {
        return num
    }
    return (num) => (num > 0 ? num : -num)
}