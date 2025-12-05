function map(arr, funct) {
    let newarr = []
    for (let index = 0; index < arr.length; index++) {
        newarr.push(funct(arr[index], index, arr))
    }
    return newarr
}
function flatMap(arr, funct) {
    let newarr = []
    for (let index = 0; index < arr.length; index++) {
        let subres = (funct(arr[index], index, arr))
        if (Array.isArray(subres)) {
            newarr.push(...subres)
        } else {
            newarr.push(subres)
        }
    }
    return newarr
}