function fold(arr, func, acc) {
    for (let index = 0; index < arr.length; index++) {
        acc = func(acc, arr[index])
    }
    return acc
}
function foldRight(arr, func, acc) {
    for (let index = arr.length - 1; index >= 0; index--) {
        acc = func(acc, arr[index])
    }
    return acc
}
function reduce(arr, func, acc = 0) {
    let index = 0;
    if (acc == 0) {
        if (arr.length >= 1) {
            acc = arr[0]
            index = 1
        }
    }
    while (index < arr.length) {
        acc = func(acc, arr[index])
        index++
    }
    return acc
}
function reduceRight(arr, func, acc = 0) {
    let index = arr.length - 1;
    if (acc == 0) {
        if (arr.length >= 1) {
            acc = arr[arr.length - 1]
            index = arr.length - 2
        }
    }
    while (index >= 0) {
        acc = func(acc, arr[index])
        index--
    }
    return acc
}