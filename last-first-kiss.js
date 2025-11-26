function first(arg) {
    if (arg.length == 0) {
        return arg
    }
    return arg[0]
}
function last(arg) {
    if (arg.length == 0) {
        return arg
    }
    return arg[arg.length - 1]
}
function kiss(arg) {
    if (arg.length <= 1) {
        return arg
    }

    return [arg[0], arg[arg.length - 1]]
}