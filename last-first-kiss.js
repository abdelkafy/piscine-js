function first(arg) {
    if (arg.length == 0) {
        return undefined
    }
    return arg[0]
}
function last(arg) {
    if (arg.length == 0) {
        return undefined
    }
    return arg[arg.length - 1]
}
function kiss(arg) {
    if (arg.length <= 1) {
        return undefined
    }

    return [arg[0], arg[arg.length - 1]]
}