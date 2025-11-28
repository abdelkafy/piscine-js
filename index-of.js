function indexOf(arr, keyword, begin) {
    if (!begin) {
        begin = 0
    }
    for (let i = begin; i < arr.length; i++) {
        if (arr[i] == keyword) {
            return i;
        }
    }
    return -1;
}
function lastIndexOf(arr, keyword, begin) {
    if (!begin) {
        begin = arr.length - 1
    }
    for (let i = begin; i >= 0; i--) {
        if (arr[i] == keyword) {
            return i;
        }
    }
    return -1;
}
function includes(arr, keyword) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == keyword) {
            return true;
        }
    }
    return false
}