function flat(arr, num = 1) {
    let result = []
    if (num == 0) {

        return arr
    }

    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
               let ender= flat(arr[i],num-1)
               for (let j=0;j<ender.length;j++){
                result.push(ender[j])
               }
            continue
        }
        result.push(arr[i])
    }
    num--
    return result
}

