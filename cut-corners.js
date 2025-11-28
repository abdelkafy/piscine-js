function round(num) {
    let checker = parseInt(num)
    let comp = num - (checker)
    return comp >= 0.5 ? num > 0 ? checker + 1 : checker - 1 : checker;
}
function ceil(num) {
    return parseInt(num) < 0 ? parseInt(num) + 1 : parseInt(num)
}
function floor(num) {
    return parseInt(num) < 0 ? parseInt(num) - 1 : parseInt(num)
}
function trunc(num) {
    return parseInt(num)
}