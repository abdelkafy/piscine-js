function sign(num) {
    return num >= 0 ? num == 0 ? 0 : 1 : -1;
}
function sameSign(arg1, arg2) {
    return arg1 * arg2 > 0 ? true : arg1 == 0 && arg2 == 0 ? true : false;
}