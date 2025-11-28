function multiply(a, b) {
    let res = 0;
    let flag = (b < 0);
    if (flag) {
        b = -b
    }
    while (b > 0) {
        res += a
        b--
    }
    return flag ? -res : res;
}
function divide(a, b) {
    if (b == 0) {
        return Infinity
    }
    let res = 0
    let flag1 = (a < 0)
    if (flag1) {
        a = -a
    }
    let flag2 = (b < 0)
    if (flag2) {
        b = -b
    }
    while (a >= b) {
        a -= b
        res++
    }
    return (flag1 && flag2) || (!flag1 && !flag2) ? res : -res;
}
function modulo(a, b) {
    if (b == 0) {
        return NaN
    }
    let res = 0
    let flag1 = (a < 0)
    if (flag1) {
        a = -a
    }
    let flag2 = (b < 0)
    if (flag2) {
        b = -b
    }
    while (a >= b) {
        a -= b
        res++
    }
    return (flag1 && flag2) || (!flag1 && !flag2) ? a : -a;
}

console.log(modulo(123, -22));
