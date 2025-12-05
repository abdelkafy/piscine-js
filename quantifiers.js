function every(arr, func) {
    for (let index = 0; index < arr.length; index++) {
        if (!func(arr[index]), index, arr) {
            return false
        }

    }
    return true
}
function some(arr, func) {
    for (let index = 0; index < arr.length; index++) {
        if (func(arr[index]), index, arr) {
            return true
        }

    }
    return false
}
function none(arr, func) {
    return !some(arr, func)
}